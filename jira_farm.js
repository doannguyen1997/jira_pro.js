// ==UserScript==
// @name         Jira Tool Pro (Direct DOM Scanner)
// @namespace    http://tampermonkey.net/
// @version      7.93
// @description  Version 7.63: Every item in the dashboard radar now renders as the same full-detail card (icon, time, key, tag, summary, operator) - no more abbreviated sub-cards. Only items sharing the same summary/assignment get visually enclosed together in a bordered frame. All other behavior unchanged.
// @match        *://kolbiss.jira.com/*
// @match        *://*.atlassian.com/*
// @match        *://*.atlassian.net/*
// @allFrames    true
// @grant        GM_notification
// @updateURL    https://jira-pro-js.pages.dev/jira_tool.js
// @downloadURL  https://jira-pro-js.pages.dev/jira_tool.js
// ==/UserScript==

/* eslint-disable */
/* jshint ignore:start */

function _0x3bc3(_0x1117ce, _0x57af6a) {
    _0x1117ce = _0x1117ce - 0x138;
    const _0x92aead = _0x92ae();
    let _0x3bc3fc = _0x92aead[_0x1117ce];
    return _0x3bc3fc;
}
function _0x92ae() {
    const _0x197b83 = [
        'm\x20remaining</b>)',
        'h\x20->\x200h\x20before\x20Deadline',
        '\x22\x20transform=\x22rotate(',
        'Copied\x20Full\x20Slack!',
        '<circle\x20cx=\x2277\x22\x20cy=\x22105\x22\x20r=\x226\x22\x20fill=\x22#4a3520\x22/>',
        'M9-6q4-7\x209-6M8-7q1-7\x205-9',
        '#f2bd1d',
        'seedling',
        '20px',
        'title',
        '🐶\x20Chó\x20(Mặc\x20định)',
        'mr-fill-1',
        'forEach',
        '#4c9a2a',
        'Timeline\x20(Always\x20Expanded)',
        'hidden',
        'write',
        '#fff0f5',
        '#77777f',
        '<ellipse\x20cx=\x22',
        '#6e5a3c',
        '#b4b4bd',
        '#5a2d14',
        'Q52\x2040\x2070\x20',
        'bloom',
        'track-1',
        'json',
        '#f28cb1',
        'nextBug',
        '🍓\x20Dâu\x20tây',
        'M54\x20108Q50\x2066\x2062\x2054Q76\x2046\x2078\x2066',
        'opacity',
        '#172B4D',
        'textContent',
        '#f2789b',
        'toLowerCase',
        '785aGHaJJ',
        's\x22\x20cx=\x22',
        'tall',
        '#6d5833',
        'mr-fill-2',
        'length',
        '\x20107l-1-10',
        '\x20<span>[',
        'M52\x20104Q54\x2090\x2052\x2076M57\x20100Q55\x2090\x2057\x2080',
        '<ellipse\x20class=\x22farm-fall\x22\x20style=\x22animation-delay:-',
        '#8a6a30',
        'displayName',
        'setProperty',
        'documentElement',
        'transition',
        'shadowRoot',
        'no-cache',
        '\x20db-group-framed',
        'No\x20Data',
        '\x22\x20stroke-width=\x220.5\x22/>',
        'appendChild',
        '#4a7a1c',
        '\x22\x20r=\x220.8\x22\x20fill=\x22#fff\x22\x20opacity=\x220.6\x22/>',
        'accountId',
        '#9a8a3a',
        '#FFFFFF',
        'url(#fbark)',
        '<path\x20class=\x22pet-tail\x22\x20',
        'storage',
        '\x22\x20r=\x221.2\x22\x20fill=\x22#fff\x22/>',
        'Vươn\x20cao',
        'reset',
        '#b7922a',
        '<rect\x20width=\x22154\x22\x20height=\x2246\x22\x20fill=\x22',
        'dark',
        'db-header',
        '1316143tFTgGk',
        '#ffd93d',
        '#7b5ac2',
        'string',
        'Settings\x20synced\x20to\x20Cloud!',
        'contextmenu',
        'toLocaleString',
        'bird',
        '\x2054\x2048)',
        'mr-settings-content',
        '\x22\x20r=\x22',
        'getContext',
        '#ffb7d0',
        'Quá\x20deadline,\x20khô',
        'parentNode',
        '\x2044)\x20scale(0.7)\x22\x20d=\x22M-2\x200l1-3\x201\x202\x201-3\x201\x203\x201-2\x201\x203Z\x22\x20fill=\x22#6fa23a\x22/>',
        'stat-left',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22filter-title\x22>Lọc\x20theo\x20Deadline</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22filter-row\x22><input\x20type=\x22checkbox\x22\x20class=\x22filter-check\x22\x20data-tier=\x22green\x22\x20checked>\x20🟢\x20Còn\x20nhiều\x20thời\x20gian</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22filter-row\x22><input\x20type=\x22checkbox\x22\x20class=\x22filter-check\x22\x20data-tier=\x22yellow\x22\x20checked>\x20🟡\x20Còn\x201\x20-\x202\x20giờ</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22filter-row\x22><input\x20type=\x22checkbox\x22\x20class=\x22filter-check\x22\x20data-tier=\x22orange\x22\x20checked>\x20🟠\x20Còn\x2030\x20-\x2060\x20phút</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22filter-row\x22><input\x20type=\x22checkbox\x22\x20class=\x22filter-check\x22\x20data-tier=\x22red\x22\x20checked>\x20🔴\x20Dưới\x2030\x20phút\x20/\x20Quá\x20hạn</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22filter-actions\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20type=\x22button\x22\x20id=\x22filter-select-all\x22>Chọn\x20tất\x20cả</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20type=\x22button\x22\x20id=\x22filter-select-none\x22>Bỏ\x20chọn</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        'image/png',
        'shiftKey',
        '#d9b25a',
        '<g\x20transform=\x22translate(',
        'bug',
        'in\x20progress',
        'PerformanceObserver',
        '#2b3a67',
        'Copied\x20path!',
        'toFixed',
        '#4e3a1a',
        '<circle\x20cx=\x22-2\x22\x20cy=\x22-4\x22\x20r=\x223\x22\x20fill=\x22',
        'getItem',
        'customfield_10602',
        'stage',
        '\x22/>',
        'bottom\x20right',
        'createElement',
        '\x2034)\x20scale(0.26)\x20translate(-54\x20-112)\x22>',
        'label',
        ')\x20scale(',
        'Unassigned',
        'Loading...',
        'M52\x20106L50\x2092L74\x20104',
        'shortcut\x20icon',
        '🌽\x20Ngô',
        'concat',
        'Jira\x20Tool\x20Pro\x20-\x20Auth\x20Error:',
        '<circle\x20cx=\x226\x22\x20cy=\x22-0.5\x22\x20r=\x222.4\x22\x20fill=\x22#e8622c\x22/><circle\x20cx=\x226.8\x22\x20cy=\x22-1.2\x22\x20r=\x220.6\x22\x20fill=\x22#222\x22/></g></g>',
        'DateTimeFormat',
        '#a58a3c',
        '#9d7a5c',
        '#b58900',
        ')\x22\x20d=\x22M0\x200Q7-7\x2015\x200Q7\x207\x200\x200Z\x22\x20fill=\x22url(#',
        'join',
        'url(#',
        'opt-view',
        '#d9ab74',
        '#160a02',
        'year',
        'walk',
        'resolved',
        '\x22\x20style=\x22--box-accent:\x20',
        'en-GB',
        'pose',
        '#e8608f',
        'radialGradient\x20cx=\x220.35\x22\x20cy=\x220.3\x22\x20r=\x220.75\x22',
        '#7F1D1D',
        'then',
        'add',
        '\x22\x20fill=\x22',
        'farm-pop',
        'scale',
        'none',
        'url(#fpet)',
        'push',
        'opt-crop',
        'M2-13L8-11',
        's\x22>',
        '<path\x20d=\x22M-8-13h5v7h-5Z\x22\x20fill=\x22#c9a86a\x22/>',
        '<path\x20transform=\x22rotate(',
        'mr-filter-btn',
        '</g><g\x20class=\x22pose-sit\x22>',
        'accent',
        '<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20--:--</div><div\x20class=\x22time-sub\x22></div>',
        '☕\x20Cà\x20phê',
        'dblclick',
        '509736AhUZVM',
        'l-3-4',
        '#e03b30',
        'checked',
        'Hạt\x20nứt',
        '#3f2a18',
        '#DCFCE7',
        '#F97316',
        'l-5-4\x201\x207Z\x22\x20fill=\x22',
        '\x22\x20stroke=\x22',
        '<path\x20d=\x22M0\x2018C-12\x2010-11-4-7-10C-6\x202-3\x209\x200\x2018ZM0\x2018C12\x2010\x2011-4\x207-10C6\x202\x203\x209\x200\x2018Z\x22\x20fill=\x22',
        'viewBox',
        'oslo-clock',
        '\x20-1q3\x203\x206\x206',
        'theme',
        '%;\x20background:',
        '\x20107Z\x22\x20fill=\x22',
        'dataset',
        'date',
        'Left-Click:\x20Open\x20Full\x20|\x20Right-Click:\x20Open\x20Client\x20Tag',
        '\x22\x20stroke=\x22#b86f05\x22\x20stroke-width=\x220.5\x22/>',
        'petTimer',
        'mouse',
        'fsoil',
        '/rest/api/2/issue/',
        '\x22\x20ry=\x221.2\x22\x20fill=\x22',
        '#d9728a',
        'Còn\x20nhiều\x20thời\x20gian',
        'M30\x2052l-5-12M78\x2048l5-13M54\x2028l7-9M44\x2032l-8-4',
        'btn-filter-active',
        '\x22\x20stroke-width=\x220.4\x22\x20',
        '\x22\x20r=\x222\x22\x20fill=\x22#b4e03a\x22\x20stroke=\x22#4a7a1c\x22\x20stroke-width=\x220.5\x22/>',
        'getHours',
        '#ff9a7a',
        '#6cc04a',
        '#f2b50c',
        'mr-gap',
        'rgba(222,\x2053,\x2011,\x200.5)',
        'startsWith',
        'db-list',
        '.farm-plant',
        '_blank',
        '-30px',
        'get',
        '<ellipse\x20class=\x22farm-fx\x20fx-drop\x22\x20style=\x22animation-delay:',
        '\x22\x20stroke-width=\x22',
        '#7a6544',
        'text/plain',
        '#d99a52',
        'resource',
        'rotate(',
        'Z:\x5c01.Ursin\x20Photo',
        '#6a3420',
        '<svg\x20width=\x2213\x22\x20height=\x2213\x22\x20viewBox=\x220\x200\x2024\x2024\x22\x20fill=\x22none\x22\x20stroke=\x22currentColor\x22\x20stroke-width=\x222.6\x22\x20stroke-linecap=\x22round\x22><line\x20x1=\x224\x22\x20y1=\x226\x22\x20x2=\x2220\x22\x20y2=\x226\x22></line><line\x20x1=\x227\x22\x20y1=\x2212\x22\x20x2=\x2217\x22\x20y2=\x2212\x22></line><line\x20x1=\x2210\x22\x20y1=\x2218\x22\x20x2=\x2214\x22\x20y2=\x2218\x22></line></svg>',
        '#6e4a2c',
        '[data-testid=\x22issue.views.issue-base.foundation.status.status-field-wrapper\x22]\x20button,\x20[data-testid*=\x22status-button\x22],\x20#status-val',
        '#7fbf3f',
        'green',
        '<path\x20d=\x22M24\x2084H84L76\x20112H32Z\x22\x20fill=\x22#b97a3d\x22/><path\x20d=\x22M27\x2094H81M30\x20103H78\x22\x20stroke=\x22#8a5426\x22\x20stroke-width=\x223\x22\x20fill=\x22none\x22/><rect\x20x=\x2221\x22\x20y=\x2280\x22\x20width=\x2266\x22\x20height=\x228\x22\x20rx=\x224\x22\x20fill=\x22#8a5426\x22/>',
        '/rest/api/3/user/properties/jiratool_settings?accountId=',
        'gone',
        '#FDE68A',
        'M54\x20108Q51\x2088\x2054\x2064M53\x2090L40\x2078M54\x2080L68\x2068',
        'lbl-target',
        'toggle',
        ')\x22\x20d=\x22M0\x200Q7\x205\x203\x2013Q1\x206-3\x203Z\x22\x20fill=\x22',
        'querySelector',
        'auto',
        ',<br>Could\x20you\x20please\x20help\x20with\x20this\x20QC2?<br>•\x20<a\x20href=\x22',
        '/><circle\x20cx=\x228\x22\x20cy=\x22-4.5\x22\x20r=\x222.8\x22\x20fill=\x22',
        'sqrt',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>',
        'userAgent',
        'theme-iridescent',
        'mr-farm-popup',
        '#a58b3a',
        'customfield_11300',
        ')\x22\x20d=\x22M0-8L2-2L8-2L3\x201L5\x207L0\x203L-5\x207L-3\x201L-8-2L-2-2Z\x22\x20fill=\x22#ffd61f\x22\x20stroke=\x22#c98f00\x22\x20stroke-width=\x220.5\x22/><circle\x20cx=\x22',
        'banana',
        'summary',
        '-15\x20',
        'mr-shift-text',
        '.customfield_10800',
        'box',
        'M54\x20107V90',
        'replace',
        'link',
        '<path\x20d=\x22',
        '#9c7b34',
        'light',
        'scheduled\x20for\x20processing',
        'active-val',
        '\x0aOP:\x20',
        '/browse/',
        'UTC',
        'sakura',
        'host',
        '-3l-2\x203M',
        '#EAB308',
        'abs',
        '<text\x20class=\x22farm-spark\x22\x20x=\x22',
        '#222',
        'Chờ\x20giờ',
        'keydown',
        '<path\x20d=\x22M44\x20110Q54\x20100\x2050\x2086Q48\x2074\x2052\x2066L60\x2068Q56\x2080\x2060\x2092Q60\x20104\x2068\x20110Q58\x20107\x2055\x20110Z\x22\x20fill=\x22url(#fbark)\x22/>',
        '\x22/><path\x20d=\x22M-6-4Q-8\x202-5\x207M6-4Q8\x202\x205\x207\x22\x20stroke=\x22#000\x22\x20stroke-width=\x220.6\x22\x20opacity=\x220.15\x22\x20fill=\x22none\x22/><ellipse\x20cx=\x22-4.5\x22\x20cy=\x22-2.5\x22\x20rx=\x222\x22\x20ry=\x223.2\x22\x20fill=\x22#fff\x22\x20opacity=\x220.6\x22\x20transform=\x22rotate(35\x20-4.5\x20-2.5)\x22/><path\x20d=\x22M0-6L-7-4L-3-8L-6-11L-1-9L0-13L2-9L7-11L4-8L8-4Z\x22\x20fill=\x22#3c7a22\x22/></g>',
        '<path\x20transform=\x22translate(',
        'color',
        '<g\x20class=\x22fx-root\x22></g>',
        '\x22\x20stroke=\x22#7a6a10\x22\x20stroke-width=\x220.6\x22/>',
        'transform\x20',
        '🐐\x20Dê',
        'value',
        'settings-popup',
        'url',
        'var(--box-color)',
        'young',
        'crack',
        'formatToParts',
        'status',
        '12h\x20->\x200h\x20before\x20Deadline',
        'floor',
        'Cây\x20con',
        '\x22\x20r=\x220.9\x22\x20fill=\x22#f7f3d0\x22/>',
        '\x22\x20r=\x223.2\x22\x20fill=\x22',
        'round',
        'M54\x2074Q40\x2068\x2028\x2056M56\x2070Q70\x2064\x2082\x2054M55\x2066Q50\x2050\x2056\x2034M40\x2065L28\x2070M70\x2062L84\x2068',
        '(prefers-color-scheme:\x20dark)',
        ';\x20--box-accent:\x20',
        'Settings\x20saved\x20(Local\x20Only).',
        'url(#fl)',
        '-3l2\x203',
        'name',
        'includes',
        '#7c5030',
        '</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22db-time-val\x22>',
        'warn',
        'noopener\x20noreferrer',
        '#a9a52e',
        '.progress-container',
        '--box-bg',
        ')\x20translate(-54\x20-72)\x22>',
        'Opening\x20folder...',
        'xo-editing',
        '#6e4426',
        '\x22/><circle\x20cy=\x22-19\x22\x20r=\x223.5\x22\x20fill=\x22#f1c29b\x22/><path\x20d=\x22M-7-20L0-26L7-20Z\x22\x20fill=\x22#e8cf86\x22\x20stroke=\x22#a8873c\x22\x20stroke-width=\x220.6\x22/>',
        'url(#for)',
        'M54\x20108Q49\x20',
        '<circle\x20r=\x2214\x22\x20fill=\x22',
        'text/html',
        'sin',
        'Bay\x20nè!',
        'iridescent',
        'created',
        '#a9d65a',
        'postMessage',
        '16:00-00:30',
        ')\x22/>',
        'q-5-1-5-7',
        '\x22/><circle\x20r=\x229\x22\x20fill=\x22',
        '</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>',
        '.filter-check',
        '\x22\x20style=\x22transform-origin:',
        ')\x22><path\x20d=\x22M0-7C4-11\x2011-8\x2011\x200C11\x207\x206\x2012\x202\x2010Q0\x209-2\x2010C-6\x2012-11\x207-11\x200C-11-8-4-11\x200-7Z\x22\x20fill=\x22url(#fred)\x22/><path\x20d=\x22M0-7Q0-11\x204-14\x22\x20stroke=\x22#5a3418\x22\x20stroke-width=\x221.8\x22\x20fill=\x22none\x22/><path\x20d=\x22M2-11Q7-17\x2012-13Q7-9\x202-11Z\x22\x20fill=\x22url(#fl)\x22/><ellipse\x20cx=\x22-5\x22\x20cy=\x22-3\x22\x20rx=\x222\x22\x20ry=\x223.5\x22\x20fill=\x22#fff\x22\x20opacity=\x220.55\x22\x20transform=\x22rotate(30\x20-5\x20-3)\x22/></g>',
        'getMinutes',
        'mervyn-shadow-host',
        '#8a5426',
        '\x20=\x20chuột\x20phải',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:flex;\x20gap:\x206px;\x20margin-top:\x204px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20class=\x22btn-save-cfg\x22\x20id=\x22btn-save-farm\x22\x20style=\x22flex:\x201;\x22>Save</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20class=\x22btn-cancel-cfg\x22\x20id=\x22btn-cancel-farm\x22\x20style=\x22flex:\x201;\x22>Cancel</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        '#b07c4c',
        'seed',
        'M-5-2l-3\x202M-1-2l-1\x202M3-2l2\x202',
        'Thu\x20hoạch\x20hơi\x20trễ',
        'application/json',
        'Hi\x20',
        's\x20linear',
        'API\x20fetch\x20failed:\x20',
        '\x22\x20style=\x22animation-delay:-',
        'q-5\x200-4-3t-1-2',
        'src',
        'box\x20box-gap',
        'from',
        '<defs>',
        'U:\x5cDelivery\x5cImage\x20Desk\x20Dropbox\x5cImageDesk\x20Delivery',
        '#f2b91d',
        'opt-motion',
        '#8f7636',
        'opt-expand',
        ')\x22><path\x20d=\x22M0\x200C2-7\x207-13\x2013-11L15-14C21-13\x2026-9\x2032-3C26\x201\x2023\x209\x2014\x209L12\x207C6\x209\x202\x205\x200\x200Z\x22\x20fill=\x22',
        '#25648f',
        '#62601f',
        'sit',
        'getEntries',
        'opt-pet',
        '🐱\x20Mèo',
        'opt-fun',
        '#7cb83a',
        '.farm-garden',
        '#c0281c',
        '#c8a47a',
        '<circle\x20cx=\x2277\x22\x20cy=\x2288\x22\x20r=\x229\x22\x20fill=\x22#5c4326\x22/>',
        'translateX(',
        '%\x22>',
        '#ff8fa3',
        'chicken',
        '\x22\x20r=\x221\x22\x20fill=\x22',
        'rel',
        '<path\x20',
        '#FFC400',
        'cssText',
        'mr-progress-marker',
        ')\x20rotate(',
        'apple',
        'getSeconds',
        'q1.5\x201.2\x203\x200',
        '#0C66E4',
        'pathname',
        'mr-marker-target',
        'wilt',
        's\x22><path\x20class=\x22farm-flap\x22\x20d=\x22M',
        '#a8826a',
        'M-7-4H4',
        'mr-settings-popup',
        'Ụt\x20ịt!',
        'duck',
        '\x2045q-2-8\x203-9l-1-3h5l-1\x203q5\x201\x203\x209Z\x22\x20fill=\x22#d2ad6b\x22\x20stroke=\x22#8a5426\x22\x20stroke-width=\x220.7\x22/>',
        '#6b6a25',
        'gentle',
        'var(--box-bg)',
        'focus',
        '1309035NpoQHl',
        '382048akzGVu',
        '#b39b45',
        'Cục\x20tác!',
        'pending',
        'petX',
        'px\x2043px\x22><g\x20transform=\x22translate(',
        '\x22/><ellipse\x20cx=\x22-1\x22\x20cy=\x22',
        '#e8890c',
        'addEventListener',
        'farm-view',
        '#6e5020',
        'min',
        'crop',
        'log',
        'M54\x20106Q',
        'Không',
        'M-2-3V0M3-3V0',
        '\x20id=\x22',
        'clipboard',
        'NFC',
        '#22A06B',
        '#ffd3e2',
        'M53\x2074Q40\x2068\x2030\x2052M55\x2070Q68\x2062\x2078\x2048M55\x2062Q52\x2044\x2054\x2028M36\x2060L24\x2062M72\x2055L86\x2056M54\x2044L44\x2032',
        'about:blank',
        'sort',
        '<g\x20class=\x22farm-truck\x22>',
        'btn-cancel-cfg',
        '#4f8a2c',
        'M2-13L8-14',
        'display',
        '\x22/></',
        'M2-13L8-12',
        'Click:\x20Short\x20Form\x20|\x20Dbl-Click:\x20Detailed\x20Form',
        '\x22\x20ry=\x22',
        '\x20[Dashboard]\x20',
        '#b9aeb0',
        '#d09236',
        '#FEF9C3',
        '#c9819b',
        '#ffe3ec',
        'corn',
        'http://www.w3.org/2000/svg',
        'entries',
        '\x27,\x20\x27_blank\x27)\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-time\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22db-time-icon\x22>',
        'water',
        '\x22\x20stroke=\x22#2c4f1c\x22\x20stroke-width=\x220.6\x22/><path\x20d=\x22M0\x200Q16-3\x2031-3',
        '\x22\x20cy=\x2243\x22\x20r=\x221.3\x22\x20fill=\x22#7a4a2b\x22/>',
        '\x2030)\x22><circle\x20r=\x227\x22\x20fill=\x22transparent\x22/><g\x20class=\x22farm-fx\x20fx-wiggle\x22>',
        '\x2056\x20',
        'icon',
        'random',
        'filter-popup',
        'getTime',
        'message',
        '🎯\x20DIRECT\x20DOM\x20RADAR',
        '<br>Thank\x20you!',
        'wither',
        'mr-farm',
        'Task:\x20',
        'toString',
        's\x22\x20',
        'type',
        ')\x22>',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22farm-garden\x22>',
        'M54\x20',
        '.issuekey',
        'q12\x202\x2014\x2016',
        'hour',
        '#3f1f0a',
        'zoomed',
        'position',
        '#FF991F',
        '/rest/api/3/myself',
        '2-digit',
        '#f3e2b8',
        'month',
        '\x20|\x20QC2:\x20',
        'Đang\x20chờ\x20dữ\x20liệu',
        'url(#fgr)',
        '\x2054\x20',
        'btn-tool',
        'attachShadow',
        'var(--text-primary)',
        'Lọc\x20theo\x20Deadline',
        '</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-info\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-key\x22>',
        'altKey',
        'stopPropagation',
        'Gâu!',
        '#86684f',
        '\x200)\x20scale(-1\x201)\x22>',
        '--box-color',
        '#dcf29a',
        'target',
        'rice',
        '#86EFAC',
        'rgba(34,\x20160,\x20107,\x200.5)',
        'createElementNS',
        'bug-wrap',
        '#8e2f5c',
        '#6a2c1e',
        '#d92b1c',
        '#f2a7c3',
        'det-target',
        'width',
        '<rect\x20x=\x2298\x22\x20y=\x2232\x22\x20width=\x2238\x22\x20height=\x229\x22\x20rx=\x221\x22\x20fill=\x22#c0392b\x22/><path\x20d=\x22M98\x2029h-9l-7\x207v5h16Z\x22\x20fill=\x22#2f6fdd\x22/><path\x20d=\x22M96\x2031h-6l-4\x205h10Z\x22\x20fill=\x22#cfeafd\x22/><circle\x20cx=\x2290\x22\x20cy=\x2242\x22\x20r=\x223.5\x22\x20fill=\x22#222\x22/><circle\x20cx=\x22127\x22\x20cy=\x2242\x22\x20r=\x223.5\x22\x20fill=\x22#222\x22/></g>',
        'data',
        '<path\x20d=\x22M54\x20',
        '#dbbcae',
        '#c4e27a',
        '#3f2614',
        'pig',
        'orange',
        'motion',
        '?fields=summary,description,created,customfield_15682,customfield_10701,customfield_10602,customfield_11300,customfield_10800,assignee,status,resolutiondate,statuscategorychangedate&_=',
        's\x22\x20d=\x22M',
        '<path\x20class=\x22pet-leg\x22\x20style=\x22animation-delay:-',
        'bud',
        '<ellipse\x20cx=\x22-1\x22\x20cy=\x22-6\x22\x20rx=\x225.5\x22\x20ry=\x227.5\x22\x20fill=\x22',
        'style',
        'operator',
        '\x22\x20cy=\x22',
        'KeyS',
        '#3B2A1A',
        '#ff9fba',
        'Chín,\x20nộp\x20thôi!',
        'Minimize\x20/\x20Expand',
        'head',
        'parse',
        '#5a2a18',
        'var(--bg-box)',
        'M0-17q-5-6-3-10M0-17q1-7\x204-9M0-17q5-3\x208-3',
        '<g\x20class=\x22farm-hoe\x22>',
        '<g\x20class=\x22farm-truck\x22><rect\x20x=\x22112\x22\x20y=\x2228\x22\x20width=\x2226\x22\x20height=\x2213\x22\x20rx=\x221\x22\x20fill=\x22#c0392b\x22/><path\x20d=\x22M116\x2028q3-7\x207\x200q3-7\x208\x200Z\x22\x20fill=\x22#d2ad6b\x22/><path\x20d=\x22M138\x2031h8l5\x206v4h-13Z\x22\x20fill=\x22#2f6fdd\x22/><path\x20d=\x22M140\x2033h5l3\x204h-8Z\x22\x20fill=\x22#cfeafd\x22/><circle\x20cx=\x22119\x22\x20cy=\x2242\x22\x20r=\x223.5\x22\x20fill=\x22#222\x22/><circle\x20cx=\x22144\x22\x20cy=\x2242\x22\x20r=\x223.5\x22\x20fill=\x22#222\x22/></g>',
        'JIRA_DOM_SCRAPED_TASKS',
        ')\x22\x20d=\x22M-6\x200Q0-6\x206\x200Q0\x206-6\x200Z\x22\x20fill=\x22',
        '<g\x20class=\x22farm-bug\x22\x20transform=\x22translate(',
        '<path\x20d=\x22M-3-13L-8-17L-9-24M3-13L8-17L9-24\x22\x20stroke=\x22#f1c29b\x22\x20stroke-width=\x222.2\x22\x20fill=\x22none\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22/>',
        'bottom\x20left',
        'top',
        'mr-db-panel',
        'sprout',
        'backgroundColor',
        'en-US',
        'url(#fw)',
        '</g><g\x20class=\x22pose-sleep\x22>',
        '<ellipse\x20cx=\x224.5\x22\x20cy=\x221\x22\x20rx=\x222.2\x22\x20ry=\x222.6\x22\x20fill=\x22#e8849a\x22/><circle\x20cx=\x224\x22\x20cy=\x220.4\x22\x20r=\x220.6\x22\x20fill=\x22#7a3040\x22/><circle\x20cx=\x225.2\x22\x20cy=\x221.8\x22\x20r=\x220.6\x22\x20fill=\x22#7a3040\x22/>',
        'square',
        'l2\x205\x205\x202-5\x202-2\x205-2-5-5-2\x205-2Z\x22\x20fill=\x22#fff3a0\x22/>',
        'Closed',
        '#9c8658',
        'mr-timer',
        ';\x20--box-color:\x20',
        '\x22\x20r=\x220.9\x22\x20fill=\x22#222\x22/>',
        'minDiff',
        '#d9730d',
        'default',
        '#cfeafd',
        'IN-',
        '<path\x20d=\x22M',
        '\x22/><ellipse\x20cy=\x22',
        '<g\x20transform=\x22translate(154\x2045)\x20scale(0.65)\x20translate(-154\x20-45)\x22><g\x20class=\x22',
        'goat',
        '\x0aPhím\x20tắt:\x20Alt+',
        'm\x20remaining)',
        'red',
        '</a>,\x20',
        'Còn\x201\x20-\x202\x20giờ',
        '#b0ad45',
        'fun',
        'repeat',
        '#f4b6c8',
        '.pet-jumper',
        '#2e1707',
        'mr_farm_fun',
        'tier',
        'transform',
        'M54\x20108C46\x20',
        'getBoundingClientRect',
        '00:30-08:30',
        'contains',
        'btn-minimize',
        'max',
        '#4f9a2c',
        'getAttribute',
        '🍌\x20Chuối',
        '#998538',
        'key',
        'error',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22settings-content\x22\x20id=\x22mr-settings-content\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Theme\x20UI:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-theme\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22default\x22>Solid\x20(Default)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22iridescent\x22>Iridescent\x20Glass</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22liquid\x22>Apple\x20Liquid\x20Glass</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Tool\x20Position:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-pos\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22right\x22>Right\x20(Default)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22left\x22>Left</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Scale:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-scale\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x220.9\x22>Small\x20(90%)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x221\x22>Default\x20(100%)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x221.2\x22>Large\x20(120%)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-top:\x202px;\x20display:\x20flex;\x20align-items:\x20center;\x20gap:\x206px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<input\x20type=\x22checkbox\x22\x20id=\x22opt-expand\x22\x20style=\x22margin:\x200;\x20cursor:\x20pointer;\x20width:\x2012px;\x20height:\x2012px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20for=\x22opt-expand\x22\x20style=\x22margin:\x200;\x20cursor:\x20pointer;\x20display:\x20inline;\x20text-transform:\x20none;\x20font-weight:\x20600;\x20font-size:\x2010.5px;\x20color:\x20var(--text-primary);\x22>Always\x20expand\x20timeline</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:flex;\x20gap:\x206px;\x20margin-top:\x204px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20class=\x22btn-save-cfg\x22\x20id=\x22btn-save-cfg\x22\x20style=\x22flex:\x201;\x22>Save</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20class=\x22btn-cancel-cfg\x22\x20id=\x22btn-cancel-cfg\x22\x20style=\x22flex:\x201;\x22>Cancel</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        'keys',
        '-15\x203-10Z\x22\x20fill=\x22',
        'remain',
        '#9bd35a',
        '🐭\x20Chuột',
        'button',
        '#DE350B',
        '<g\x20class=\x22pose-walk\x22\x20transform=\x22scale(0.85)\x22>',
        'transformOrigin',
        '#f4b400',
        'some',
        'busy',
        '<circle\x20cx=\x229\x22\x20cy=\x22-5\x22\x20r=\x220.7\x22\x20fill=\x22#fff\x22/>',
        'setAttribute',
        'quality\x20control',
        '\x22\x20r=\x221.1\x22\x20fill=\x22#3b9dff\x22/>',
        '🐰\x20Thỏ',
        'scheduled',
        'M54\x20107Q50\x2094\x2043\x2088',
        '#7a3a24',
        '#d6457a',
        '#7C2D12',
        '.customfield_10602',
        'position:\x20absolute;\x20bottom:\x20-30px;\x20left:\x2050%;\x20transform:\x20translateX(-50%);\x20background:\x20var(--btn-slack-bg);\x20color:\x20var(--btn-slack-text);\x20font-size:\x2010px;\x20padding:\x204px\x208px;\x20border-radius:\x204px;\x20opacity:\x200;\x20transition:\x20all\x200.3s;\x20white-space:\x20nowrap;\x20pointer-events:\x20none;\x20z-index:\x2010;',
        '<div\x20class=\x22farm-flag\x22\x20style=\x22left:',
        'mr-marker-deadline',
        'play',
        'btn-settings',
        '\x22\x20fill=\x22none\x22\x20stroke-linecap=\x22round\x22/>',
        'Sát\x20deadline,\x20héo\x20nặng',
        '#6b5a3a',
        'cos',
        'M-\x20Trinh\x20Kim\x20Ngoc\x20(Mon)',
        '33732atqLKM',
        '<ellipse\x20cx=\x22-2.5\x22\x20cy=\x220\x22\x20rx=\x221.8\x22\x20ry=\x223.6\x22\x20fill=\x22',
        '#5aad3a',
        'M54\x20107Q',
        '#ffd21f',
        'heart',
        'toDataURL',
        '#e8e2d4',
        '\x20-1q3-3\x206-7M',
        '\x22\x20y=\x2222\x22\x20font-size=\x229\x22\x20font-weight=\x22800\x22\x20fill=\x22#6b778c\x22>z\x20z</text>',
        '#c9a08f',
        'querySelectorAll',
        '#5f4330',
        '#f7a8b8',
        ')\x20translate(-54\x20-108)\x22><g\x20class=\x22',
        '<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20',
        '#4a2c1a',
        '#aaa844',
        'Trễ\x20target,\x20rũ\x20lá',
        '#4aa3df',
        '<path\x20d=\x22M5-14q-1-6\x205-6t5\x206Z\x22\x20fill=\x22#d2ad6b\x22/></g>',
        'tasks',
        '<path\x20d=\x22M-6\x20',
        'mr-oslo-clock',
        'mr-db-list',
        'matchMedia',
        'toUpperCase',
        'Đang\x20nở',
        'farm-walk',
        'preventDefault',
        '\x22/><circle\x20cx=\x22',
        'match',
        'closest',
        'left',
        '#b58458',
        'url(#fsoil)',
        'Copied\x20Simple\x20Slack!',
        '#FEE2E2',
        '/jira/dashboards/23864',
        '#9d9a37',
        'mr-folder-iframe',
        '#c9903a',
        'no-store',
        '<rect\x20x=\x22-13\x22\x20y=\x22-19\x22\x20width=\x2227\x22\x20height=\x2220\x22\x20fill=\x22transparent\x22/></g></g></g></g></g><text\x20class=\x22pet-zz\x20farm-spark\x22\x20y=\x2231\x22\x20font-size=\x227\x22\x20font-weight=\x22800\x22\x20fill=\x22#6b778c\x22\x20style=\x22display:none\x22>z\x20z</text>',
        '\x22/><path\x20',
        '#ffd43b',
        'l1\x202\x202\x201-2\x201-1\x202-1-2-2-1\x202-1Z\x22\x20fill=\x22#fff3a0\x22/>',
        '#FFEDD5',
        '#ffc21a',
        'M54\x20108Q50\x2090\x2054\x2066M53\x2090L40\x2076M54\x2080L68\x2066',
        'emoji',
        '#c2a94e',
        'q-6-1-4-9',
        '\x22\x20stroke-width=\x220.4\x22/>',
        'customfield_10800',
        '\x22\x20y=\x22',
        '#b5cf5a',
        '#c9973c',
        'KeyZ',
        'click',
        'M54\x20107Q55\x2092\x2056\x2082',
        '🌻\x20Hướng\x20dương',
        '\x22\x20stroke-width=\x220.4\x22\x20transform=\x22rotate(30\x20-1\x20-6)\x22/><ellipse\x20cx=\x22-3\x22\x20cy=\x22-2.5\x22\x20rx=\x224\x22\x20ry=\x222.8\x22\x20fill=\x22',
        '<path\x20d=\x22M0-6L-9-9L-3-10L0-15L3-10L9-9Z\x22\x20fill=\x22#3c7a22\x22/></g>',
        'fbark',
        'Farm\x20Game',
        '<div\x20class=\x22db-operator\x22>👤\x20',
        'harvest',
        'day',
        'toDateString',
        'ripe',
        'Display\x20Settings',
        '#9a3d06',
        'N/A',
        '🐛\x20+1\x20(',
        '#8d7b4a',
        'Chít\x20chít!',
        '#ff9b4a',
        '#ffd27a',
        'visibilitychange',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22farm-land\x22\x20title=\x22',
        'radialGradient',
        'M0\x200V-40M0-14l-8-6M0-22l8-6M0-30l-6-5',
        'tr.issuerow',
        '#f2cc55',
        '#8d7446',
        'linearGradient',
        'jiraToolProSettings',
        '#ffffff',
        '#FCA5A5',
        'href',
        'right',
        '.summary',
        '#a86f00',
        'theme-liquid',
        'PUT',
        'classList',
        'q-9\x204-13-3',
        'height',
        '\x22\x20stroke-width=\x220.4\x22\x20transform=\x22rotate(',
        'Meo!',
        '#2c6320',
        '\x22\x20cy=\x228\x22\x20rx=\x222.5\x22\x20ry=\x221.5\x22\x20fill=\x22#a58b3a\x22/>',
        '10px',
        '<circle\x20cx=\x22',
        'has',
        'M54\x20108Q52\x20',
        '#14532D',
        'ceil',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-empty\x22\x20style=\x22text-align:\x20left;\x20padding:\x2016px\x2012px;\x20font-size:\x2011px;\x20line-height:\x201.6;\x20color:\x20var(--text-primary);\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<b\x20style=\x22color:#22A06B\x22>🟢\x20SCANNING\x20DOM...</b><br><br>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Đang\x20đọc\x20trực\x20tiếp\x20dữ\x20liệu\x20từ\x20bảng.<br>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Hãy\x20chắc\x20chắn\x20bảng\x20của\x20bạn\x20đã\x20tải\x20xong!\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>',
        '\x22\x20rx=\x221.9\x22\x20ry=\x223.6\x22\x20fill=\x22',
        'det-deadline',
        'div',
        'bottom',
        'farm-box',
        '<ellipse\x20cx=\x224\x22\x20cy=\x221.5\x22\x20rx=\x22',
        'innerHTML',
        'pet',
        'items',
        '🪳\x20Gián',
        '<g\x20transform=\x22translate(54\x20',
        'metaKey',
        '<path\x20d=\x22M7-14h7v7H7ZM14-11l6-3\x22\x20fill=\x22#5b8def\x22\x20stroke=\x22#2f5fb3\x22\x20stroke-width=\x221.2\x22/>',
        '\x0aThank\x20you!',
        'Task:\x20[',
        '#ffc1d8',
        'M54\x20108V',
        '<ellipse\x20cx=\x22-2\x22\x20cy=\x22-8\x22\x20rx=\x221.7\x22\x20ry=\x226\x22\x20fill=\x22',
        'timer',
        'Click\x20to\x20Toggle\x20Timeline\x20(Auto-close\x207s)',
        'test',
        ')\x22><path\x20d=\x22M0\x200C-12-10-12-32\x200-44C12-32\x2012-10\x200\x200Z\x22\x20fill=\x22url(#',
        '26px',
        'mr-filter-popup',
        'px)',
        '#ffe27a',
        '22963088VAbyCh',
        'h\x20->\x20',
        '#filter-select-none',
        '\x22\x20cy=\x2213\x22\x20rx=\x220.7\x22\x20ry=\x221.8\x22\x20fill=\x22#3b9dff\x22/>',
        '#e8a13a',
        ';\x22>',
        'remove',
        '#22C55E',
        'datetime',
        '<circle\x20class=\x22farm-drop\x22\x20style=\x22animation-delay:-',
        'opt-scale',
        'action-zone',
        'position:\x20fixed;\x20bottom:\x2020px;\x20z-index:\x20999999;\x20transition:\x20transform\x200.4s\x20cubic-bezier(0.16,\x201,\x200.3,\x201),\x20left\x200.4s\x20ease,\x20right\x200.4s\x20ease;',
        '#7d663c',
        'span',
        'dark-mode',
        'for',
        'now',
        '\x2062\x20',
        '#3c7a22',
        '\x22\x20stroke=\x22#1f4416\x22\x20stroke-width=\x220.35\x22/>',
        'Europe/Oslo',
        '#e8a80a',
        'xo\x20editing',
        'observe',
        '#3f2416',
        '#713F12',
        '#c9a227',
        '#2f9e8f',
        '🍎\x20Táo',
        '#e8cf8a',
        '#fff',
        '.gap-val',
        ';\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20',
        'block',
        'beforeend',
        '<text\x20class=\x22farm-fx\x20fx-rise\x22\x20x=\x22',
        'dead',
        '\x22\x20r=\x220.8\x22\x20fill=\x22#fff\x22/>',
        'Jira\x20Tool\x20Pro\x20-\x20Farm\x20Error:',
        'mr-marker-yellow',
        'trim',
        'className',
        'view',
        '#5f8f35',
        '\x22\x20style=\x22animation-delay:',
        '/><ellipse\x20cx=\x22-4\x22\x20cy=\x22-1\x22\x20rx=\x223\x22\x20ry=\x221.3\x22\x20fill=\x22',
        'quality\x20control\x202',
        '#8a8a34',
        's\x22><g\x20class=\x22',
        '\x2090Q',
        'M63\x20109L64\x2020',
        '#ad8a45',
        'mr-shift-fill',
        '<br>•\x20Deadline:\x20',
        '<path\x20class=\x22farm-fx\x20fx-rise\x22\x20style=\x22animation-delay:',
        '_lvl',
        'M54\x20108Q52\x2096\x2055\x2082',
        'assignee',
        'Jira\x20Tool\x20Pro\x20-\x20API\x20Fetch\x20Error:',
        '#d3e8a0',
        'slice',
        '#8fbf3a',
        '0\x200\x20154\x2046',
        'diffMins',
        'open',
        'Ra\x20nụ',
        ')\x22\x20d=\x22M-3-10C',
        'opt-theme',
        '🟢\x20Jira\x20Tool\x20Pro:\x20Authenticated\x20high\x20privilege\x20for\x20',
        '#8fae4a',
        '<span\x20class=\x22gap-val\x22></span>',
        '#8a3a2a',
        'sunflower',
        '<ellipse\x20class=\x22farm-fx\x20fx-rain\x22\x20style=\x22animation-delay:',
        'Chíp!',
        'Z\x22\x20fill=\x22',
        '#5cae38',
        '17:00-01:30',
        'filter',
        'Nụ\x20lớn',
        'setItem',
        '#a39a45',
        '#6f8f34',
        'sleep',
        '<path\x20d=\x22M44\x20107L47\x2094L52\x2098L57\x2092L64\x20107Z\x22\x20fill=\x22#8a5a33\x22/>',
        'rabbit',
        'description',
        'minimized',
        'tag',
        'customfield_15682',
        'url(#fd)',
        '<path\x20d=\x22M5-17L15-2\x22\x20stroke=\x22#7a4a2b\x22\x20stroke-width=\x221.8\x22/><path\x20d=\x22M15-2l-5\x202\x201-4Z\x22\x20fill=\x22#6c757d\x22/></g>',
        '\x22\x20stroke-width=\x220.6\x22/>',
        '</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20',
        '#ff9fc0',
        'fields',
        '</g>',
        'normalize',
        'M54\x20108Q52\x2096\x2054\x2082',
        'budbig',
        '<g\x20class=\x22farm-bird\x22\x20style=\x22animation-delay:',
        '.pet-move',
        '#7c0f0a',
        'mr_notify_',
        '/favicon.ico',
        'btn-cancel-farm',
        '</div><div\x20class=\x22time-sub\x22>[',
        'bar',
        'dashboard-panel',
        '\x0aDL:\x20',
        '8202348UJoswe',
        '#80662e',
        '\x200-',
        'm\x20left!',
        '\x20107Q',
        'q-18-10-10-28q0\x2018\x2010\x2028q10-10\x2010-28q8\x2018-10\x2028Z\x22\x20fill=\x22#7fbf3f\x22/>',
        '\x22\x20stroke-width=\x220.8\x22/>',
        'Overdue\x20',
        'minute',
        '\x22\x20stroke=\x22#d3e8a0\x22\x20stroke-width=\x220.7\x22\x20opacity=\x220.7\x22\x20fill=\x22none\x22/></g>',
        'tomato',
        'newValue',
        'childElementCount',
        'statuscategorychangedate',
        'grow',
        ')\x22><path\x20d=\x22M0\x2013C-7\x209-12\x201-10-5C-8-10-3-9\x200-7C3-9\x208-10\x2010-5C12\x201\x207\x209\x200\x2013Z\x22\x20fill=\x22',
        '#fbfbfb',
        'off',
        '🌾\x20Lúa',
        '#5a3a24',
        '#f4d35e',
        'M54\x20107Q60\x2096\x2066\x2091',
        'insertAdjacentHTML',
        '#ef7a1a',
        '#e8f0c0',
        'harvestLate',
        'closed',
        '.panel',
        'map',
        ']</span></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-assignee\x22>',
        '.fx-root',
        'Thu\x20hoạch\x20đẹp!',
        '</g></g></svg>',
        'url(#fred)',
        '#filter-select-all',
        'opt-pos',
        '#8cbf3a',
        '55px\x20sans-serif',
        '<path\x20d=\x22M-4-2l0-5\x204\x203ZM0-4l4-3\x200\x205Z\x22\x20fill=\x22',
        'issue',
        'getElementById',
        '\x22/><g\x20class=\x22farm-cloud\x22\x20fill=\x22#fff\x22\x20opacity=\x220.85\x22><ellipse\x20cx=\x2230\x22\x20cy=\x228\x22\x20rx=\x228\x22\x20ry=\x223\x22/><ellipse\x20cx=\x2234\x22\x20cy=\x226\x22\x20rx=\x224.5\x22\x20ry=\x223\x22/></g>',
        '<g\x20class=\x22pose-walk\x22>',
        '<g\x20transform=\x22translate(0\x2045)\x22><g\x20class=\x22pet-move\x22\x20style=\x22transform:translateX(120px)\x22><g\x20class=\x22pet-turn\x22><g\x20class=\x22pet-jumper\x22><g\x20class=\x22pet-body\x22\x20transform=\x22scale(0.75)\x22>',
        'body',
        '#3B331A',
        'exclamation',
        '<circle\x20class=\x22farm-dirt\x22\x20style=\x22animation-delay:-',
        'stringify',
        'dog',
        'innerText',
        'writeText',
        '💧\x20',
        'same-origin',
        '#5a3214',
        '09:30-17:00',
        '#d97c00',
        '#d2cc63',
        '\x2045)\x22><path\x20d=\x22M-2-7L-4\x200M2-7L4\x200\x22\x20stroke=\x22#3b3f5c\x22\x20stroke-width=\x222.4\x22\x20stroke-linecap=\x22round\x22/><rect\x20x=\x22-4\x22\x20y=\x22-16\x22\x20width=\x228\x22\x20height=\x2210\x22\x20rx=\x223\x22\x20fill=\x22',
        'info-zone',
        'strawberry',
        'alwaysExpand',
        'track-2',
        '<div\x20class=\x22label\x22\x20style=\x22text-align:\x20left;\x20padding-left:\x202px;\x22>TARGET\x20GAP</div>',
        'c-5-3-4-8\x200-5c4-3\x205\x202\x200\x205Z\x22\x20fill=\x22#ff5c8a\x22/>',
        'openfolder://',
        '</div>',
        'Còn\x2030\x20-\x2060\x20phút',
        '.pet-zz',
        '#fff07a',
        'Beee!',
        '\x22\x20rx=\x22',
        '#6f6c22',
        'coffee',
        ')\x22\x20stroke=\x22#2c4f1c\x22\x20stroke-width=\x220.6\x22/>',
        'circle',
        'Z\x22\x20fill=\x22#8e2f5c\x22/>',
        'code',
        '#FDBA74'
    ];
    _0x92ae = function () {
        return _0x197b83;
    };
    return _0x92ae();
}
(function (_0x4242f6, _0x4da53c) {
    const _0x4570eb = _0x3bc3;
    const _0x38d2c1 = _0x4242f6();
    while (!![]) {
        try {
            const _0x101b2e = -parseInt(_0x4570eb(0x3fe)) / 0x1 + -parseInt(_0x4570eb(0x192)) / 0x2 + -parseInt(_0x4570eb(0x191)) / 0x3 + parseInt(_0x4570eb(0x270)) / 0x4 * (-parseInt(_0x4570eb(0x3da)) / 0x5) + parseInt(_0x4570eb(0x453)) / 0x6 + parseInt(_0x4570eb(0x367)) / 0x7 + parseInt(_0x4570eb(0x2f8)) / 0x8;
            if (_0x101b2e === _0x4da53c) {
                break;
            } else {
                _0x38d2c1['push'](_0x38d2c1['shift']());
            }
        } catch (_0x188f0d) {
            _0x38d2c1['push'](_0x38d2c1['shift']());
        }
    }
}(_0x92ae, 0xd1ddd));
(function () {
    'use strict';
    const _0x5d0482 = _0x3bc3;
    function _0x54ac16(_0x3bb58c) {
        const _0x145830 = _0x3bc3;
        return (_0x3bb58c || '')['replace'](/\s*[-–—]\s+(?:[^-–—]*\bservice|professional standard|xo[\s-]*editing)\b.*$/i, '')[_0x145830(0x321)]();
    }
    function _0x374e56() {
        const _0x1a9ce4 = _0x3bc3;
        let _0x36a24f = document[_0x1a9ce4(0x27b)](_0x1a9ce4(0x2c3));
        if (_0x36a24f[_0x1a9ce4(0x3df)] === 0x0)
            return;
        let _0x35260a = [];
        let _0x5ebd48 = Date[_0x1a9ce4(0x309)]();
        _0x36a24f['forEach'](_0x1bdd9a => {
            const _0x2b13dd = _0x1a9ce4;
            let _0x5cee35 = _0x1bdd9a[_0x2b13dd(0x495)](_0x2b13dd(0x1d3));
            let _0x4ec90d = _0x1bdd9a['querySelector'](_0x2b13dd(0x2cc));
            let _0x35e78e = _0x1bdd9a[_0x2b13dd(0x495)](_0x2b13dd(0x265));
            let _0x2a753c = _0x1bdd9a[_0x2b13dd(0x495)](_0x2b13dd(0x4a5));
            let _0xa44f54 = _0x1bdd9a['querySelector']('.customfield_10701\x20time');
            if (_0x5cee35 && _0xa44f54) {
                let _0x4a3068 = _0x5cee35[_0x2b13dd(0x399)][_0x2b13dd(0x321)]();
                let _0x18824e = _0x4ec90d ? _0x54ac16(_0x4ec90d['innerText']) : '';
                let _0x1a9745 = _0x35e78e ? _0x35e78e[_0x2b13dd(0x399)][_0x2b13dd(0x321)]() : '';
                let _0x5e66f8 = _0x2a753c ? _0x2a753c[_0x2b13dd(0x399)]['trim']() : '';
                let _0xeca62c = _0xa44f54['getAttribute'](_0x2b13dd(0x300));
                if (_0xeca62c) {
                    let _0x324f3b = new Date(_0xeca62c)['getTime']();
                    let _0x512821 = Math[_0x2b13dd(0x4cc)]((_0x324f3b - _0x5ebd48) / 0xea60);
                    _0x35260a['push']({
                        'key': _0x4a3068,
                        'tag': _0x1a9745,
                        'summary': _0x18824e,
                        'operator': _0x5e66f8,
                        'deadlineMs': _0x324f3b,
                        'diffMins': _0x512821
                    });
                }
            }
        });
        if (_0x35260a[_0x1a9ce4(0x3df)] > 0x0) {
            window[_0x1a9ce4(0x21c)][_0x1a9ce4(0x146)]({
                'type': 'JIRA_DOM_SCRAPED_TASKS',
                'tasks': _0x35260a
            }, '*');
            if (_0x38a366) {
                clearInterval(_0x38a366);
                _0x38a366 = null;
            }
        }
    }
    let _0x38a366 = setInterval(_0x374e56, 0x7d0);
    _0x374e56();
    setTimeout(() => {
        if (_0x38a366) {
            clearInterval(_0x38a366);
            _0x38a366 = null;
        }
    }, 0x4e20);
    setInterval(_0x374e56, 0x4e20);
    if (window !== window[_0x5d0482(0x21c)])
        return;
    let _0x2e340d = 0x0;
    let _0x16f440 = 0x0;
    let _0x12492a = null;
    let _0x2172a6 = ![];
    let _0x14bdf3 = null;
    let _0x40d147 = {
        'position': _0x5d0482(0x2cb),
        'scale': 0x1,
        'alwaysExpand': ![],
        'theme': 'default',
        'view': _0x5d0482(0x364),
        'crop': _0x5d0482(0x341),
        'motion': _0x5d0482(0x18e),
        'fun': 'on',
        'pet': _0x5d0482(0x398)
    };
    window[_0x5d0482(0x19a)](_0x5d0482(0x3f6), _0x337cb4 => {
        const _0x55cdde = _0x5d0482;
        if (_0x337cb4[_0x55cdde(0x24c)] === _0x55cdde(0x2c7) && _0x337cb4[_0x55cdde(0x372)]) {
            try {
                _0x40d147 = {
                    ..._0x40d147,
                    ...JSON[_0x55cdde(0x211)](_0x337cb4[_0x55cdde(0x372)])
                };
                const _0x18e3c4 = document[_0x55cdde(0x38f)](_0x55cdde(0x150));
                if (_0x18e3c4)
                    _0x21fe26(_0x18e3c4);
            } catch (_0x5598c9) {
            }
        }
    });
    let _0x268892 = null;
    let _0x5b5308 = null;
    let _0x22e832 = null;
    let _0x4f072e = null;
    let _0x4a0dc1 = null;
    let _0x586373 = null;
    let _0x2924e6 = null;
    let _0x1c91ad = null;
    let _0x378a80 = ![];
    let _0x5129d4 = _0x5d0482(0x425);
    let _0x4d2b83 = 'Unassigned';
    let _0x325462 = '';
    let _0x384825 = location['href'];
    let _0x3774d9 = 0x0;
    let _0x2dc791 = ![];
    let _0x42f2ee = {
        'emoji': null,
        'url': null
    };
    let _0x2964b7 = {};
    let _0x484e0f = [];
    let _0x2814d4 = ![];
    let _0x3da519 = {
        'green': !![],
        'yellow': !![],
        'orange': !![],
        'red': !![]
    };
    window['addEventListener'](_0x5d0482(0x1c7), _0x1daade => {
        const _0x3043db = _0x5d0482;
        if (_0x1daade['data'] && _0x1daade[_0x3043db(0x1fb)][_0x3043db(0x1cf)] === _0x3043db(0x217)) {
            let _0x22f343 = _0x1daade[_0x3043db(0x1fb)][_0x3043db(0x285)];
            let _0x545ee6 = Date[_0x3043db(0x309)]();
            _0x22f343['forEach'](_0x511b9f => {
                const _0x55d621 = _0x3043db;
                if (_0x511b9f[_0x55d621(0x338)] !== null && _0x511b9f[_0x55d621(0x338)] > 0x0 && _0x511b9f['diffMins'] <= 0x3c) {
                    let _0x57be85 = _0x511b9f[_0x55d621(0x338)] <= 0x14 ? 0x3 : 0x1;
                    let _0xcd2e77 = _0x2964b7[_0x511b9f[_0x55d621(0x24c)]] || 0x0;
                    if (_0xcd2e77 !== _0x57be85) {
                        _0x2964b7[_0x511b9f['key']] = _0x57be85;
                        const _0x3157f9 = _0x55d621(0x360)['concat'](_0x511b9f[_0x55d621(0x24c)], _0x55d621(0x330))[_0x55d621(0x42a)](_0x57be85);
                        const _0x3f0f55 = localStorage['getItem'](_0x3157f9);
                        if (!_0x3f0f55 || _0x545ee6 - parseInt(_0x3f0f55) > 0x36ee80) {
                            localStorage[_0x55d621(0x349)](_0x3157f9, _0x545ee6[_0x55d621(0x1cd)]());
                            let _0x238e15 = _0x511b9f[_0x55d621(0x338)] <= 0x1e ? '🔴' : '🟡';
                            GM_notification({
                                'title': ''['concat'](_0x238e15, _0x55d621(0x1b4))[_0x55d621(0x42a)](_0x511b9f[_0x55d621(0x24c)], ':\x20')[_0x55d621(0x42a)](_0x511b9f['diffMins'], _0x55d621(0x36a)),
                                'text': _0x55d621(0x2ec)[_0x55d621(0x42a)](_0x511b9f[_0x55d621(0x351)], ']\x20')[_0x55d621(0x42a)](_0x511b9f[_0x55d621(0x4a2)]),
                                'timeout': 0x2710
                            });
                        }
                    }
                }
            });
            _0x22f343['sort']((_0x413598, _0x264eeb) => _0x413598['diffMins'] - _0x264eeb[_0x3043db(0x338)]);
            _0x484e0f = _0x22f343;
            if (location[_0x3043db(0x183)][_0x3043db(0x4d8)](_0x3043db(0x296))) {
                _0x492fb3(Date['now']());
            }
        }
    });
    function _0x21fe26(_0x2273c8) {
        const _0x1e5245 = _0x5d0482;
        if (!_0x2273c8)
            return;
        if (_0x40d147[_0x1e5245(0x1d8)] === _0x1e5245(0x291)) {
            _0x2273c8[_0x1e5245(0x208)][_0x1e5245(0x2cb)] = _0x1e5245(0x496);
            _0x2273c8[_0x1e5245(0x208)][_0x1e5245(0x291)] = _0x1e5245(0x3be);
            _0x2273c8['style'][_0x1e5245(0x257)] = _0x1e5245(0x21b);
        } else {
            _0x2273c8['style'][_0x1e5245(0x291)] = _0x1e5245(0x496);
            _0x2273c8[_0x1e5245(0x208)][_0x1e5245(0x2cb)] = _0x1e5245(0x3be);
            _0x2273c8[_0x1e5245(0x208)][_0x1e5245(0x257)] = _0x1e5245(0x420);
        }
        _0x2273c8['style'][_0x1e5245(0x241)] = 'scale('[_0x1e5245(0x42a)](_0x40d147[_0x1e5245(0x444)], ')');
        _0x2273c8[_0x1e5245(0x2d0)][_0x1e5245(0x2fe)](_0x1e5245(0x2ce), _0x1e5245(0x49c));
        if (_0x40d147[_0x1e5245(0x461)] === 'liquid') {
            _0x2273c8['classList'][_0x1e5245(0x441)](_0x1e5245(0x2ce));
        } else if (_0x40d147[_0x1e5245(0x461)] === _0x1e5245(0x143)) {
            _0x2273c8[_0x1e5245(0x2d0)]['add'](_0x1e5245(0x49c));
        }
        if (_0x5c8873) {
            const _0x207f8b = _0x5c8873[_0x1e5245(0x38f)](_0x1e5245(0x189));
            if (_0x207f8b) {
                if (_0x40d147[_0x1e5245(0x1d8)] === 'left') {
                    _0x207f8b[_0x1e5245(0x208)]['right'] = _0x1e5245(0x496);
                    _0x207f8b[_0x1e5245(0x208)]['left'] = '0';
                } else {
                    _0x207f8b[_0x1e5245(0x208)][_0x1e5245(0x291)] = _0x1e5245(0x496);
                    _0x207f8b[_0x1e5245(0x208)][_0x1e5245(0x2cb)] = '0';
                }
            }
        }
        const _0x593cc3 = _0x5c8873 && _0x5c8873[_0x1e5245(0x38f)](_0x1e5245(0x49d));
        if (_0x593cc3) {
            _0x593cc3[_0x1e5245(0x208)][_0x1e5245(0x291)] = _0x40d147['position'] === _0x1e5245(0x291) ? '0' : _0x1e5245(0x496);
            _0x593cc3[_0x1e5245(0x208)][_0x1e5245(0x2cb)] = _0x40d147[_0x1e5245(0x1d8)] === _0x1e5245(0x291) ? _0x1e5245(0x496) : '0';
        }
        if (_0x5c8873) {
            const _0x148629 = _0x5c8873['querySelector']('.panel');
            if (_0x148629) {
                if (_0x40d147[_0x1e5245(0x3a4)]) {
                    _0x148629[_0x1e5245(0x2d0)]['add']('zoomed');
                    if (_0x149597) {
                        clearTimeout(_0x149597);
                        _0x149597 = null;
                    }
                } else {
                    _0x148629[_0x1e5245(0x2d0)][_0x1e5245(0x2fe)](_0x1e5245(0x1d7));
                }
                const _0x355918 = _0x5c8873['querySelector'](_0x1e5245(0x4de));
                if (_0x355918)
                    _0x355918[_0x1e5245(0x3bf)] = _0x40d147[_0x1e5245(0x3a4)] ? 'Timeline\x20(Always\x20Expanded)' : _0x1e5245(0x2f1);
            }
        }
    }
    async function _0x521ded(_0x44125f) {
        const _0x1abea5 = _0x5d0482;
        try {
            const _0x122b72 = localStorage[_0x1abea5(0x41c)](_0x1abea5(0x2c7));
            if (_0x122b72) {
                _0x40d147 = {
                    ..._0x40d147,
                    ...JSON[_0x1abea5(0x211)](_0x122b72)
                };
                const _0x3fff1f = document['getElementById'](_0x1abea5(0x150));
                if (_0x3fff1f)
                    _0x21fe26(_0x3fff1f);
            }
        } catch (_0x31b5fe) {
        }
        try {
            const _0x3173ae = await fetch(_0x1abea5(0x48e)[_0x1abea5(0x42a)](_0x44125f), { 'headers': { 'Accept': _0x1abea5(0x158) } });
            if (_0x3173ae['ok']) {
                const _0x62987d = await _0x3173ae[_0x1abea5(0x3d0)]();
                if (_0x62987d && _0x62987d['value']) {
                    _0x40d147 = {
                        ..._0x40d147,
                        ..._0x62987d[_0x1abea5(0x4c3)]
                    };
                    localStorage['setItem']('jiraToolProSettings', JSON[_0x1abea5(0x397)](_0x40d147));
                    const _0x3e5416 = document[_0x1abea5(0x38f)]('mervyn-shadow-host');
                    if (_0x3e5416)
                        _0x21fe26(_0x3e5416);
                }
            }
        } catch (_0x2ef353) {
        }
    }
    async function _0x38e706(_0x2eda9f) {
        const _0x4db228 = _0x5d0482;
        _0x40d147 = {
            ..._0x40d147,
            ..._0x2eda9f
        };
        localStorage[_0x4db228(0x349)](_0x4db228(0x2c7), JSON[_0x4db228(0x397)](_0x40d147));
        const _0x15e622 = document[_0x4db228(0x38f)](_0x4db228(0x150));
        if (_0x15e622)
            _0x21fe26(_0x15e622);
        if (_0x14bdf3) {
            try {
                await fetch(_0x4db228(0x48e)[_0x4db228(0x42a)](_0x14bdf3), {
                    'method': _0x4db228(0x2cf),
                    'headers': {
                        'Accept': _0x4db228(0x158),
                        'Content-Type': 'application/json'
                    },
                    'body': JSON[_0x4db228(0x397)](_0x40d147)
                });
                _0x51b4ab(_0x4db228(0x402));
            } catch (_0x905c8) {
                _0x51b4ab(_0x4db228(0x4d4));
            }
        }
    }
    function _0x38325c(_0x154ad6) {
        const _0x1be0f4 = _0x5d0482;
        if (!_0x154ad6)
            return null;
        return _0x154ad6[_0x1be0f4(0x35a)](_0x1be0f4(0x1a5))[_0x1be0f4(0x4a8)](/\xA0/g, '\x20')[_0x1be0f4(0x4a8)](/[\u200B-\u200D\uFEFF]/g, '')[_0x1be0f4(0x4a8)](/[<>:"\/\\|?*]/g, '')[_0x1be0f4(0x4a8)](/\s+/g, '\x20')[_0x1be0f4(0x321)]()['replace'](/\.+$/, '');
    }
    function _0x1c4b20() {
        const _0x5c74ec = _0x5d0482;
        const _0x112bfd = new Date();
        const _0x102052 = new Date(_0x112bfd[_0x5c74ec(0x404)](_0x5c74ec(0x220), { 'timeZone': _0x5c74ec(0x30d) }));
        const _0x5246be = new Date(_0x112bfd[_0x5c74ec(0x404)]('en-US', { 'timeZone': _0x5c74ec(0x4b1) }));
        return Math['round']((_0x102052[_0x5c74ec(0x1c6)]() - _0x5246be[_0x5c74ec(0x1c6)]()) / 0x36ee80);
    }
    function _0x441de6() {
        const _0x544d39 = _0x5d0482;
        const _0xc879ae = new Date();
        const _0x1bc038 = _0x1c4b20() === 0x2;
        const _0x3f7301 = new Date(_0xc879ae[_0x544d39(0x404)](_0x544d39(0x220), { 'timeZone': _0x544d39(0x30d) }));
        const _0x301ecd = _0x3f7301[_0x544d39(0x473)]() + _0x3f7301[_0x544d39(0x14f)]() / 0x3c + _0x3f7301[_0x544d39(0x180)]() / 0xe10;
        let _0x23a070 = '';
        let _0x173a3b = 0x0, _0x59d788 = 0x0, _0x2af7cc = 0x0;
        if (_0x1bc038) {
            if (_0x301ecd >= 1.5 && _0x301ecd < 9.5) {
                _0x23a070 = '01:30-09:30';
                _0x173a3b = 1.5;
                _0x59d788 = 9.5;
                _0x2af7cc = 0x8;
            } else if (_0x301ecd >= 9.5 && _0x301ecd < 0x11) {
                _0x23a070 = _0x544d39(0x39e);
                _0x173a3b = 9.5;
                _0x59d788 = 0x11;
                _0x2af7cc = 7.5;
            } else {
                _0x23a070 = _0x544d39(0x346);
                _0x173a3b = 0x11;
                _0x59d788 = 25.5;
                _0x2af7cc = 8.5;
            }
        } else {
            if (_0x301ecd >= 0.5 && _0x301ecd < 8.5) {
                _0x23a070 = _0x544d39(0x244);
                _0x173a3b = 0.5;
                _0x59d788 = 8.5;
                _0x2af7cc = 0x8;
            } else if (_0x301ecd >= 8.5 && _0x301ecd < 0x10) {
                _0x23a070 = '08:30-16:00';
                _0x173a3b = 8.5;
                _0x59d788 = 0x10;
                _0x2af7cc = 7.5;
            } else {
                _0x23a070 = _0x544d39(0x147);
                _0x173a3b = 0x10;
                _0x59d788 = 24.5;
                _0x2af7cc = 8.5;
            }
        }
        let _0x50bfae = _0x301ecd;
        if (_0x173a3b >= 0x10 && _0x301ecd < 0x10)
            _0x50bfae = _0x301ecd + 0x18;
        let _0x27a4ce = _0x59d788 - _0x50bfae;
        let _0x5bf41f = (_0x50bfae - _0x173a3b) / _0x2af7cc * 0x64;
        let _0x1ee794 = Math['floor'](_0x27a4ce);
        let _0x2f9bc2 = Math[_0x544d39(0x4cc)]((_0x27a4ce - _0x1ee794) * 0x3c);
        return {
            'label': _0x23a070,
            'remain': ''['concat'](_0x1ee794, 'h\x20')[_0x544d39(0x42a)](_0x2f9bc2, 'm'),
            'pct': Math[_0x544d39(0x19d)](0x64, Math['max'](0x0, _0x5bf41f))
        };
    }
    function _0x435f80(_0x4f70c6) {
        const _0x340d35 = _0x5d0482;
        const _0x1438a8 = new Intl[(_0x340d35(0x42d))](_0x340d35(0x43b), {
            'timeZone': _0x340d35(0x30d),
            'hour12': ![],
            'year': 'numeric',
            'month': _0x340d35(0x1db),
            'day': _0x340d35(0x1db),
            'hour': '2-digit',
            'minute': _0x340d35(0x1db)
        });
        const _0x5feeec = _0x1438a8[_0x340d35(0x4c9)](_0x4f70c6);
        let _0x309db2 = {};
        _0x5feeec['forEach'](_0x464326 => _0x309db2[_0x464326['type']] = _0x464326['value']);
        return _0x309db2;
    }
    function _0x2175db(_0x3e3f22) {
        const _0x22a885 = _0x5d0482;
        if (!_0x3e3f22 || _0x3e3f22 === _0x22a885(0x425))
            return _0x22a885(0x425);
        const _0x191e39 = String(_0x3e3f22)[_0x22a885(0x28f)](/\(([^)]+)\)/);
        return _0x191e39 ? _0x191e39[0x1][_0x22a885(0x321)]() : String(_0x3e3f22)['split']('\x20')[0x0][_0x22a885(0x321)]();
    }
    function _0x52dc6c(_0x23e1cb, _0xfed332) {
        const _0x278f6b = _0x5d0482;
        let _0xa3fb7e = (_0xfed332 || '')[_0x278f6b(0x3d9)]();
        let _0x19b510 = _0x278f6b(0x3b2);
        if (_0xa3fb7e['includes'](_0x278f6b(0x327)))
            _0x19b510 = 'heart';
        else if (_0xa3fb7e[_0x278f6b(0x4d8)](_0x278f6b(0x4ad)))
            _0x19b510 = _0x278f6b(0x224);
        else if (_0xa3fb7e[_0x278f6b(0x4d8)](_0x278f6b(0x195)))
            _0x19b510 = _0x278f6b(0x395);
        if (_0x19b510 === _0x278f6b(0x224)) {
            if (_0x23e1cb > 0x78)
                return {
                    'bg': '#22A06B',
                    'color': '#ffffff',
                    'icon': '🟩'
                };
            if (_0x23e1cb > 0x3c)
                return {
                    'bg': _0x278f6b(0x17b),
                    'color': '#172B4D',
                    'icon': '🟨'
                };
            if (_0x23e1cb > 0x1e)
                return {
                    'bg': _0x278f6b(0x1d9),
                    'color': _0x278f6b(0x3d6),
                    'icon': '🟧'
                };
            return {
                'bg': _0x278f6b(0x255),
                'color': _0x278f6b(0x2c8),
                'icon': '🟥'
            };
        } else if (_0x19b510 === _0x278f6b(0x275)) {
            if (_0x23e1cb > 0x78)
                return {
                    'bg': _0x278f6b(0x1a6),
                    'color': _0x278f6b(0x2c8),
                    'icon': '💚'
                };
            if (_0x23e1cb > 0x3c)
                return {
                    'bg': _0x278f6b(0x17b),
                    'color': _0x278f6b(0x3d6),
                    'icon': '💛'
                };
            if (_0x23e1cb > 0x1e)
                return {
                    'bg': _0x278f6b(0x1d9),
                    'color': '#172B4D',
                    'icon': '🧡'
                };
            return {
                'bg': _0x278f6b(0x255),
                'color': _0x278f6b(0x2c8),
                'icon': '❤️'
            };
        } else if (_0x19b510 === _0x278f6b(0x395)) {
            let _0xa3754d = _0x278f6b(0x255), _0x401fd6 = _0x278f6b(0x2c8);
            if (_0x23e1cb > 0x78)
                _0xa3754d = _0x278f6b(0x1a6);
            else if (_0x23e1cb > 0x3c) {
                _0xa3754d = _0x278f6b(0x17b);
                _0x401fd6 = _0x278f6b(0x3d6);
            } else if (_0x23e1cb > 0x1e) {
                _0xa3754d = '#FF991F';
                _0x401fd6 = '#172B4D';
            }
            return {
                'bg': _0xa3754d,
                'color': _0x401fd6,
                'icon': '❕'
            };
        } else {
            if (_0x23e1cb > 0x78)
                return {
                    'bg': _0x278f6b(0x1a6),
                    'color': _0x278f6b(0x2c8),
                    'icon': '🟢'
                };
            if (_0x23e1cb > 0x3c)
                return {
                    'bg': '#FFC400',
                    'color': '#172B4D',
                    'icon': '🟡'
                };
            if (_0x23e1cb > 0x1e)
                return {
                    'bg': '#FF991F',
                    'color': _0x278f6b(0x3d6),
                    'icon': '🟠'
                };
            return {
                'bg': '#DE350B',
                'color': _0x278f6b(0x2c8),
                'icon': '🔴'
            };
        }
    }
    function _0x2d7edf(_0x51fdd4) {
        const _0x490026 = _0x5d0482;
        if (_0x51fdd4 === 0x0)
            return '0m';
        let _0x4eaa9a = _0x51fdd4 < 0x0 ? '-' : '';
        let _0x51c3d6 = Math[_0x490026(0x4b6)](_0x51fdd4);
        let _0x30f1a4 = Math[_0x490026(0x4cc)](_0x51c3d6 / 0x3c);
        let _0x3095ab = _0x51c3d6 % 0x3c;
        return _0x4eaa9a + (_0x30f1a4 > 0x0 ? ''['concat'](_0x30f1a4, 'h\x20') : '') + ''['concat'](_0x3095ab, 'm');
    }
    const _0x8cb3cd = {
        'green': {
            'light': {
                'bg': _0x5d0482(0x459),
                'color': _0x5d0482(0x2db)
            },
            'dark': {
                'bg': '#1F3B2C',
                'color': _0x5d0482(0x1f0)
            },
            'accent': _0x5d0482(0x2ff),
            'icon': '🟢',
            'label': _0x5d0482(0x46e)
        },
        'yellow': {
            'light': {
                'bg': _0x5d0482(0x1b7),
                'color': _0x5d0482(0x312)
            },
            'dark': {
                'bg': _0x5d0482(0x394),
                'color': _0x5d0482(0x490)
            },
            'accent': _0x5d0482(0x4b5),
            'icon': '🟡',
            'label': _0x5d0482(0x238)
        },
        'orange': {
            'light': {
                'bg': _0x5d0482(0x29f),
                'color': _0x5d0482(0x264)
            },
            'dark': {
                'bg': _0x5d0482(0x20c),
                'color': _0x5d0482(0x3b5)
            },
            'accent': _0x5d0482(0x45a),
            'icon': '🟠',
            'label': _0x5d0482(0x3aa)
        },
        'red': {
            'light': {
                'bg': _0x5d0482(0x295),
                'color': _0x5d0482(0x43f)
            },
            'dark': {
                'bg': '#3B1F1F',
                'color': _0x5d0482(0x2c9)
            },
            'accent': '#EF4444',
            'icon': '🔴',
            'label': 'Dưới\x2030\x20phút\x20/\x20Quá\x20hạn'
        }
    };
    function _0xc0807e(_0x35acbb) {
        const _0x37da82 = _0x5d0482;
        const _0x409c75 = _0x35acbb < 0x0 ? 0x0 : _0x35acbb;
        if (_0x409c75 > 0x78)
            return _0x37da82(0x48c);
        if (_0x409c75 > 0x3c)
            return 'yellow';
        if (_0x409c75 > 0x1e)
            return _0x37da82(0x201);
        return _0x37da82(0x236);
    }
    function _0x55d900(_0x570c97) {
        const _0x40dc6d = _0x5d0482;
        const _0x501f43 = _0xc0807e(_0x570c97);
        const _0x4d213f = !!(_0x5c8873 && _0x5c8873['host'] && _0x5c8873[_0x40dc6d(0x4b3)]['classList'][_0x40dc6d(0x245)](_0x40dc6d(0x307)));
        const _0x305b16 = _0x8cb3cd[_0x501f43];
        const _0x353f97 = _0x4d213f ? _0x305b16[_0x40dc6d(0x3fc)] : _0x305b16[_0x40dc6d(0x4ac)];
        return {
            'bg': _0x353f97['bg'],
            'color': _0x353f97[_0x40dc6d(0x4be)],
            'accent': _0x305b16[_0x40dc6d(0x44f)],
            'icon': _0x305b16['icon'],
            'tier': _0x501f43
        };
    }
    function _0x1fc0cd() {
        const _0x16215a = _0x5d0482;
        if (!_0x5c8873)
            return;
        const _0x706fdb = _0x5c8873[_0x16215a(0x38f)](_0x16215a(0x44d));
        if (!_0x706fdb)
            return;
        const _0x327b4a = Object[_0x16215a(0x24f)](_0x3da519)['every'](_0x1181ba => _0x3da519[_0x1181ba]);
        _0x706fdb['classList'][_0x16215a(0x493)](_0x16215a(0x470), !_0x327b4a);
    }
    function _0x47b2fa(_0x40bcbb) {
        const _0x27cba8 = _0x5d0482;
        let _0x5e7511 = new Map();
        let _0x340c69 = [];
        _0x40bcbb['forEach'](_0x4c40c6 => {
            const _0x3ceeb7 = _0x3bc3;
            let _0x27d213 = (_0x4c40c6[_0x3ceeb7(0x4a2)] || _0x4c40c6['key'])['trim']();
            if (!_0x5e7511[_0x3ceeb7(0x2d9)](_0x27d213)) {
                _0x5e7511['set'](_0x27d213, {
                    'summary': _0x4c40c6[_0x3ceeb7(0x4a2)],
                    'tag': _0x4c40c6[_0x3ceeb7(0x351)],
                    'items': []
                });
                _0x340c69[_0x3ceeb7(0x447)](_0x27d213);
            }
            _0x5e7511[_0x3ceeb7(0x47e)](_0x27d213)[_0x3ceeb7(0x2e6)]['push'](_0x4c40c6);
        });
        let _0x43b76b = _0x340c69[_0x27cba8(0x383)](_0xf1d96b => {
            const _0x2442fa = _0x27cba8;
            let _0x278ecb = _0x5e7511[_0x2442fa(0x47e)](_0xf1d96b);
            _0x278ecb['items']['sort']((_0x5a2f44, _0x3e048b) => _0x5a2f44['diffMins'] - _0x3e048b[_0x2442fa(0x338)]);
            _0x278ecb['minDiff'] = _0x278ecb[_0x2442fa(0x2e6)][0x0][_0x2442fa(0x338)];
            _0x278ecb[_0x2442fa(0x209)] = _0x278ecb['items'][0x0]['operator'];
            return _0x278ecb;
        });
        _0x43b76b[_0x27cba8(0x1aa)]((_0x48d18c, _0x41ef4c) => _0x48d18c[_0x27cba8(0x22b)] - _0x41ef4c['minDiff']);
        return _0x43b76b;
    }
    function _0x492fb3(_0x11ab86) {
        const _0x4d0abb = _0x5d0482;
        if (!_0x5c8873)
            return;
        const _0x18e79f = _0x5c8873[_0x4d0abb(0x38f)]('mr-db-list');
        if (!_0x18e79f)
            return;
        let _0x43d0de = '';
        if (_0x484e0f[_0x4d0abb(0x3df)] === 0x0) {
            _0x43d0de += _0x4d0abb(0x2dd);
        } else {
            const _0x1af986 = _0x47b2fa(_0x484e0f);
            const _0x4fd879 = _0x1af986[_0x4d0abb(0x347)](_0x4e9afe => _0x3da519[_0xc0807e(_0x4e9afe['minDiff'])]);
            if (_0x4fd879[_0x4d0abb(0x3df)] === 0x0) {
                _0x43d0de += '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-empty\x22\x20style=\x22text-align:\x20left;\x20padding:\x2016px\x2012px;\x20font-size:\x2011px;\x20line-height:\x201.6;\x20color:\x20var(--text-primary);\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20🔍\x20Không\x20có\x20task\x20nào\x20khớp\x20bộ\x20lọc\x20hiện\x20tại.\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>';
            } else {
                _0x4fd879[_0x4d0abb(0x3c2)](_0x516f75 => {
                    const _0x400fdf = _0x4d0abb;
                    const _0x47b75d = _0x516f75['items']['length'] > 0x1;
                    const _0x35c05c = _0x55d900(_0x516f75['minDiff'])[_0x400fdf(0x44f)];
                    _0x43d0de += '<div\x20class=\x22db-group'[_0x400fdf(0x42a)](_0x47b75d ? _0x400fdf(0x3eb) : '', _0x400fdf(0x43a))[_0x400fdf(0x42a)](_0x35c05c, _0x400fdf(0x2fd));
                    _0x516f75[_0x400fdf(0x2e6)][_0x400fdf(0x3c2)](_0x3730af => {
                        const _0x4d6818 = _0x400fdf;
                        const _0x9de1ea = _0x55d900(_0x3730af[_0x4d6818(0x338)]);
                        const _0x9047a2 = _0x2d7edf(_0x3730af[_0x4d6818(0x338)]);
                        const _0x5c9972 = _0x3730af[_0x4d6818(0x209)] ? _0x2175db(_0x3730af[_0x4d6818(0x209)]) : '';
                        _0x43d0de += '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-card-main\x22\x20style=\x22--box-bg:\x20'[_0x4d6818(0x42a)](_0x9de1ea['bg'], _0x4d6818(0x229))['concat'](_0x9de1ea['color'], _0x4d6818(0x4d3))['concat'](_0x9de1ea[_0x4d6818(0x44f)], ';\x22\x20onclick=\x22window.open(\x27/browse/')['concat'](_0x3730af[_0x4d6818(0x24c)], _0x4d6818(0x1bd))[_0x4d6818(0x42a)](_0x9de1ea['icon'], _0x4d6818(0x4da))[_0x4d6818(0x42a)](_0x9047a2, _0x4d6818(0x1e6))[_0x4d6818(0x42a)](_0x3730af['key'], _0x4d6818(0x3e1))[_0x4d6818(0x42a)](_0x3730af[_0x4d6818(0x351)] || _0x4d6818(0x2b9), _0x4d6818(0x384))[_0x4d6818(0x42a)](_0x3730af[_0x4d6818(0x4a2)], _0x4d6818(0x356))[_0x4d6818(0x42a)](_0x5c9972 ? _0x4d6818(0x2b2)[_0x4d6818(0x42a)](_0x5c9972, _0x4d6818(0x3a9)) : '', _0x4d6818(0x49a));
                    });
                    _0x43d0de += '</div>';
                });
            }
        }
        _0x18e79f[_0x4d0abb(0x2e4)] = _0x43d0de;
        _0x2814d4 = !![];
    }
    const _0x4998de = {
        'sunflower': _0x5d0482(0x2ad),
        'rice': _0x5d0482(0x379),
        'tomato': '🍅\x20Cà\x20chua',
        'apple': _0x5d0482(0x315),
        'corn': _0x5d0482(0x429),
        'strawberry': _0x5d0482(0x3d3),
        'banana': _0x5d0482(0x24a),
        'coffee': _0x5d0482(0x451),
        'sakura': '🌸\x20Hoa\x20anh\x20đào'
    };
    let _0x57e254 = null;
    let _0x4698f5 = null;
    let _0x526b63 = '';
    function _0x1cae8b(_0x33528d, _0x419a3d, _0x9921cb, _0x5c0933, _0x296c69, _0x33004e) {
        const _0x3b8b5f = _0x5d0482;
        if (_0x296c69)
            return 'harvest';
        if (_0x33528d > _0x5c0933)
            return _0x33528d - _0x5c0933 > 0x18 * 0x36ee80 ? _0x3b8b5f(0x48f) : _0x3b8b5f(0x31d);
        if (_0x33528d > _0x9921cb)
            return (_0x33528d - _0x9921cb) / Math[_0x3b8b5f(0x247)](_0x5c0933 - _0x9921cb, 0x1) < 0.5 ? _0x3b8b5f(0x185) : _0x3b8b5f(0x1ca);
        if ((_0x2924e6 || '')[_0x3b8b5f(0x4d8)]('quality\x20control'))
            return _0x3b8b5f(0x2b6);
        const _0x17c8d5 = _0x419a3d && _0x419a3d < _0x9921cb ? _0x419a3d : _0x9921cb - 0xc * 0x36ee80;
        const _0x40653e = (_0x33528d - _0x17c8d5) / (_0x9921cb - _0x17c8d5);
        return _0x5b0458(_0x40653e);
    }
    const _0x1aa570 = [
        _0x5d0482(0x155),
        'crack',
        'sprout',
        'seedling',
        _0x5d0482(0x4c7),
        'grow',
        _0x5d0482(0x3dc),
        _0x5d0482(0x206),
        _0x5d0482(0x35c),
        _0x5d0482(0x3ce),
        'ripe'
    ];
    function _0x5b0458(_0x49e50c) {
        return _0x1aa570[Math['max'](0x0, Math['min'](0xa, Math['floor'](_0x49e50c * 0xb)))];
    }
    const _0x3e7609 = (_0x1fa794, _0x4c85e5, _0x20dfa0, _0x11eb40, _0x76de40, _0x48dddc = 0x0) => _0x5d0482(0x3c9)[_0x5d0482(0x42a)](_0x1fa794, _0x5d0482(0x20a))['concat'](_0x4c85e5, _0x5d0482(0x3ae))[_0x5d0482(0x42a)](_0x20dfa0, _0x5d0482(0x1b3))[_0x5d0482(0x42a)](_0x11eb40, _0x5d0482(0x442))[_0x5d0482(0x42a)](_0x76de40, _0x5d0482(0x3b8))['concat'](_0x48dddc, '\x20')[_0x5d0482(0x42a)](_0x1fa794, '\x20')[_0x5d0482(0x42a)](_0x4c85e5, ')\x22/>');
    const _0x243e0a = (_0x20abf3, _0x23e84b, _0x1f7019) => _0x5d0482(0x4aa)['concat'](_0x20abf3, _0x5d0482(0x45c))['concat'](_0x23e84b, _0x5d0482(0x480))['concat'](_0x1f7019, _0x5d0482(0x26b));
    function _0x1d9e5d() {
        const _0x39a34d = _0x5d0482;
        const _0x1f066a = (_0x362a23, _0x1c2754, _0x1898dc, _0x475e59, _0x14d212) => '<'[_0x39a34d(0x42a)](_0x14d212 ? _0x39a34d(0x43e) : 'linearGradient\x20x1=\x220\x22\x20y1=\x220\x22\x20x2=\x221\x22\x20y2=\x221\x22', _0x39a34d(0x1a3))[_0x39a34d(0x42a)](_0x362a23, '\x22><stop\x20offset=\x220\x22\x20stop-color=\x22')[_0x39a34d(0x42a)](_0x1c2754, '\x22/><stop\x20offset=\x220.55\x22\x20stop-color=\x22')['concat'](_0x1898dc, '\x22/><stop\x20offset=\x221\x22\x20stop-color=\x22')[_0x39a34d(0x42a)](_0x475e59, _0x39a34d(0x1b0))[_0x39a34d(0x42a)](_0x14d212 ? _0x39a34d(0x2c1) : _0x39a34d(0x2c6), '>');
        return _0x39a34d(0x161) + _0x1f066a('fl', _0x39a34d(0x252), _0x39a34d(0x248), '#24561a') + _0x1f066a('fw', _0x39a34d(0x3a0), _0x39a34d(0x297), _0x39a34d(0x169)) + _0x1f066a('fd', '#c39a4c', _0x39a34d(0x3e4), _0x39a34d(0x41a)) + _0x1f066a('fred', _0x39a34d(0x474), _0x39a34d(0x1f6), _0x39a34d(0x35f), 0x1) + _0x1f066a(_0x39a34d(0x308), _0x39a34d(0x2be), _0x39a34d(0x37e), _0x39a34d(0x2b8), 0x1) + _0x1f066a('fgr', _0x39a34d(0x1ed), _0x39a34d(0x38b), _0x39a34d(0x3ef), 0x1) + _0x1f066a('fpet', _0x39a34d(0x3ac), '#ffbe14', _0x39a34d(0x39f), 0x1) + _0x1f066a(_0x39a34d(0x46a), '#9c6a40', _0x39a34d(0x13b), '#3f2614', 0x1) + _0x1f066a(_0x39a34d(0x2b0), _0x39a34d(0x154), '#7c5030', '#44281a') + '</defs>';
    }
    const _0x45cc58 = () => _0x3e7609(0x36, 0x6c, 0x1e, 0x9, _0x5d0482(0x293)) + [
        [
            -0x16,
            0x0
        ],
        [
            -0xd,
            0x3
        ],
        [
            -0x4,
            -0x2
        ],
        [
            0x7,
            0x3
        ],
        [
            0x10,
            -0x1
        ],
        [
            0x17,
            0x2
        ],
        [
            0xb,
            -0x3
        ],
        [
            -0x11,
            -0x3
        ]
    ][_0x5d0482(0x383)]((_0x24b8f2, _0x329cae) => _0x3e7609(0x36 + _0x24b8f2[0x0], 0x6b + _0x24b8f2[0x1], 1.8 + _0x329cae % 0x3 * 0.5, 1.2, _0x329cae % 0x2 ? _0x5d0482(0x1ff) : _0x5d0482(0x292)))[_0x5d0482(0x432)]('');
    function _0x2420e1(_0x1c13b6, _0x47d3e1, _0x421a06, _0xe49e3a, _0x1b6537) {
        const _0x13e6e0 = _0x5d0482;
        const _0x4383f8 = {
            '#5aad3a': _0x13e6e0(0x4d5),
            '#6cc04a': 'url(#fl)',
            '#a58b3a': _0x13e6e0(0x221),
            '#b39b45': 'url(#fw)',
            '#b0ad45': _0x13e6e0(0x221)
        }[_0xe49e3a] || _0x13e6e0(0x353);
        const _0x3c1a7f = [
            0x7,
            0xd,
            0x13
        ][_0x13e6e0(0x383)](_0x72d7ca => 'M'[_0x13e6e0(0x42a)](_0x72d7ca, _0x13e6e0(0x278))[_0x13e6e0(0x42a)](_0x72d7ca, _0x13e6e0(0x460)))['join']('');
        return _0x13e6e0(0x413)[_0x13e6e0(0x42a)](_0x1c13b6, '\x20')[_0x13e6e0(0x42a)](_0x47d3e1, ')\x20scale(')[_0x13e6e0(0x42a)](_0x421a06, '\x20')[_0x13e6e0(0x42a)](Math[_0x13e6e0(0x4b6)](_0x421a06), _0x13e6e0(0x17e))[_0x13e6e0(0x42a)](_0x1b6537 || 0x0, _0x13e6e0(0x167))['concat'](_0x4383f8, _0x13e6e0(0x1bf))[_0x13e6e0(0x42a)](_0x3c1a7f, _0x13e6e0(0x370));
    }
    function _0x48e569(_0xd19ead, _0x233438, _0x5a98c7, _0xe6a978 = _0x5d0482(0x446), _0x552d45 = _0x5d0482(0x39d), _0x30392c = _0x5d0482(0x23e)) {
        const _0x2bb0a7 = _0x5d0482;
        const _0x40079e = (_0x1ac914, _0x401f83, _0x33c136, _0xb0e8d0, _0x20f48e) => Array[_0x2bb0a7(0x160)]({ 'length': _0x1ac914 }, (_0x97bc3b, _0x3c3ba8) => _0x2bb0a7(0x44c)[_0x2bb0a7(0x42a)](_0x401f83 + _0x3c3ba8 * 0x168 / _0x1ac914, ')\x20scale(')[_0x2bb0a7(0x42a)](0x1 - _0x3c3ba8 % 0x3 * 0.05, _0x2bb0a7(0x33b))[_0x2bb0a7(0x42a)](-_0xb0e8d0, _0x2bb0a7(0x4a3))[_0x2bb0a7(0x42a)](-_0xb0e8d0 * 0.8, '\x20')[_0x2bb0a7(0x42a)](-_0x33c136 * 0.82, '\x200\x20')[_0x2bb0a7(0x42a)](-_0x33c136, 'C')[_0x2bb0a7(0x42a)](_0xb0e8d0 * 0.9, '\x20')[_0x2bb0a7(0x42a)](-_0x33c136 * 0.8, '\x20')[_0x2bb0a7(0x42a)](_0xb0e8d0, _0x2bb0a7(0x250))[_0x2bb0a7(0x42a)](_0x20f48e, _0x2bb0a7(0x467)))[_0x2bb0a7(0x432)]('');
        let _0x4b4f4a = '';
        for (let _0x15a92c = 0x1; _0x15a92c < 0x37; _0x15a92c++) {
            const _0x16543d = 1.75 * Math[_0x2bb0a7(0x499)](_0x15a92c), _0x50bc8b = _0x15a92c * 2.39996;
            _0x4b4f4a += _0x2bb0a7(0x2d8)['concat']((_0x16543d * Math[_0x2bb0a7(0x26e)](_0x50bc8b))[_0x2bb0a7(0x419)](0x1), _0x2bb0a7(0x20a))['concat']((_0x16543d * Math[_0x2bb0a7(0x141)](_0x50bc8b))[_0x2bb0a7(0x419)](0x1), _0x2bb0a7(0x178))['concat'](_0x15a92c > 0x1e && _0x15a92c % 0x3 === 0x0 ? _0x2bb0a7(0x1b6) : _0x2bb0a7(0x436), _0x2bb0a7(0x41f));
        }
        return '<g\x20transform=\x22translate('[_0x2bb0a7(0x42a)](_0xd19ead, '\x20')[_0x2bb0a7(0x42a)](_0x233438, _0x2bb0a7(0x424))[_0x2bb0a7(0x42a)](_0x5a98c7, _0x2bb0a7(0x1d0))[_0x2bb0a7(0x42a)](_0x40079e(0xf, 0xc, 0x1d, 0x8, _0xe6a978))[_0x2bb0a7(0x42a)](_0x40079e(0xf, 0x0, 0x19, 0x7, _0xe6a978), _0x2bb0a7(0x13f))[_0x2bb0a7(0x42a)](_0x552d45, _0x2bb0a7(0x14a))[_0x2bb0a7(0x42a)](_0x30392c, _0x2bb0a7(0x41f))['concat'](_0x4b4f4a, '</g>');
    }
    const _0x508a5a = (_0x39f0d1, _0x1e0cb0, _0x4766ac) => _0x5d0482(0x413)[_0x5d0482(0x42a)](_0x39f0d1, '\x20')['concat'](_0x1e0cb0, ')\x20scale(')['concat'](_0x4766ac / 0xa, _0x5d0482(0x14e));
    const _0x2458b2 = (_0x15f1e5, _0x1754fa, _0x14f739, _0x4110ef = _0x5d0482(0x388)) => '<g\x20transform=\x22translate('[_0x5d0482(0x42a)](_0x15f1e5, '\x20')[_0x5d0482(0x42a)](_0x1754fa, _0x5d0482(0x424))[_0x5d0482(0x42a)](_0x14f739 / 0xa, ')\x22><path\x20d=\x22M0-7C6-11\x2012-6\x2011\x201C10\x208\x205\x2010\x200\x2010S-10\x208-11\x201C-12-6-6-11\x200-7Z\x22\x20fill=\x22')['concat'](_0x4110ef, _0x5d0482(0x4bc));
    const _0x1bd425 = (_0x5e4c45, _0x59990c, _0x10e4f2, _0x288fe6, _0x5ae6b3 = 3.5) => [
        0x0,
        0x48,
        0x90,
        0xd8,
        0x120
    ]['map'](_0x4054c0 => _0x5d0482(0x2d8)[_0x5d0482(0x42a)](_0x5e4c45, _0x5d0482(0x20a))[_0x5d0482(0x42a)](_0x59990c - _0x5ae6b3, _0x5d0482(0x408))[_0x5d0482(0x42a)](_0x5ae6b3, _0x5d0482(0x442))['concat'](_0x10e4f2, _0x5d0482(0x3b8))[_0x5d0482(0x42a)](_0x4054c0, '\x20')[_0x5d0482(0x42a)](_0x5e4c45, '\x20')['concat'](_0x59990c, _0x5d0482(0x148)))[_0x5d0482(0x432)]('') + _0x5d0482(0x2d8)[_0x5d0482(0x42a)](_0x5e4c45, _0x5d0482(0x20a))['concat'](_0x59990c, _0x5d0482(0x408))['concat'](_0x5ae6b3 * 0.7, '\x22\x20fill=\x22')[_0x5d0482(0x42a)](_0x288fe6, _0x5d0482(0x41f));
    function _0x583030(_0x3c50d7) {
        const _0x4874d6 = _0x5d0482;
        if (_0x3c50d7 === _0x4874d6(0x185))
            return _0x243e0a(_0x4874d6(0x3d4), _0x4874d6(0x3f2), 0x5) + _0x2420e1(0x34, 0x5a, -0x1, _0x4874d6(0x49e), 0x14) + _0x2420e1(0x35, 0x5e, 0x1, _0x4874d6(0x193), 0x19) + _0x48e569(0x50, 0x48, 0.75, _0x4874d6(0x2c4), _0x4874d6(0x1ea), _0x4874d6(0x42f));
        if (_0x3c50d7 === _0x4874d6(0x1ca))
            return _0x243e0a('M54\x20108Q46\x2068\x2062\x2062Q78\x2056\x2080\x2080', _0x4874d6(0x165), 0x5) + _0x2420e1(0x34, 0x5a, -0.9, _0x4874d6(0x4ab), -0xa) + _0x2420e1(0x35, 0x60, 0.9, '#8d6f30', 0x2d) + _0x48e569(0x51, 0x56, 0.6, _0x4874d6(0x2a9), _0x4874d6(0x27c), '#765640');
        if (_0x3c50d7 === 'dead')
            return _0x243e0a('M54\x20108L50\x2070L68\x2060L76\x2082', _0x4874d6(0x481), 4.5) + _0x2420e1(0x34, 0x5a, -0.7, _0x4874d6(0x305), -0x1e) + _0x2420e1(0x34, 0x50, 0.6, _0x4874d6(0x3dd), 0x4b) + _0x4874d6(0x173);
        const _0x23eeff = {
            'seedling': 0x50,
            'young': 0x44,
            'grow': 0x38,
            'tall': 0x2a
        }[_0x3c50d7] || 0x30;
        let _0x328f49 = _0x243e0a(_0x4874d6(0x13e)[_0x4874d6(0x42a)]((0x6c + _0x23eeff) / 0x2, '\x2054\x20')['concat'](_0x23eeff), _0x4874d6(0x3c3), 0x5);
        if (_0x3c50d7 === _0x4874d6(0x3bd))
            return _0x328f49 + _0x2420e1(0x34, 0x5c, -0.7, _0x4874d6(0x272), 0xf) + _0x2420e1(0x35, 0x5a, 0.7, _0x4874d6(0x475), -0x14) + _0x2420e1(0x36, 0x50, 0.45, _0x4874d6(0x475), -0x23);
        _0x328f49 += _0x2420e1(0x34, 0x56, -1.1, _0x4874d6(0x475), 0xf) + _0x2420e1(0x35, 0x5e, 1.1, _0x4874d6(0x272), -0x14);
        if (_0x3c50d7 === 'young')
            return _0x328f49 + _0x2420e1(0x36, 0x44, 0.6, _0x4874d6(0x475), -0x1e);
        if (_0x3c50d7 === _0x4874d6(0x375) || _0x3c50d7 === _0x4874d6(0x3dc))
            _0x328f49 += _0x2420e1(0x34, 0x46, -0.9, _0x4874d6(0x272), 0x14) + _0x2420e1(0x36, 0x42, 0.9, '#6cc04a', -0x1e);
        if (_0x3c50d7 === 'grow')
            return _0x328f49 + _0x2420e1(0x36, 0x38, 0.6, _0x4874d6(0x475), -0x28);
        if (_0x3c50d7 === _0x4874d6(0x3dc))
            return _0x328f49 + _0x2420e1(0x34, 0x34, -0.7, '#6cc04a', 0x1e) + _0x2420e1(0x36, 0x2a, 0.6, _0x4874d6(0x475), -0x28);
        if (_0x3c50d7 === 'bud')
            return _0x328f49 + _0x3e7609(0x36, 0x2c, 0x8, 0xa, '#7cb83a');
        if (_0x3c50d7 === _0x4874d6(0x35c))
            return _0x328f49 + _0x3e7609(0x36, 0x28, 0xd, 0x10, _0x4874d6(0x16f)) + '<path\x20d=\x22M45\x2032Q54\x2012\x2063\x2032Q54\x2026\x2045\x2032Z\x22\x20fill=\x22#ffc21a\x22/>';
        if (_0x3c50d7 === _0x4874d6(0x3ce))
            return _0x328f49 + [
                -0x3c,
                -0x1e,
                0x0,
                0x1e,
                0x3c
            ][_0x4874d6(0x383)](_0x2b6f5d => _0x3e7609(0x36, 0x1e, 0x6, 0xe, '#ffc21a', 0x0)[_0x4874d6(0x4a8)]('rotate(0\x2054\x2030)', _0x4874d6(0x485)[_0x4874d6(0x42a)](_0x2b6f5d, _0x4874d6(0x406))))['join']('') + _0x3e7609(0x36, 0x30, 0xd, 0xa, _0x4874d6(0x16f));
        return _0x328f49 + _0x48e569(0x36, 0x2a, 1.15);
    }
    function _0x1c00cc(_0x485512) {
        const _0x3967d8 = _0x5d0482;
        const [_0x385eb6, _0x18d8af, _0x533ae4, _0x131871, _0x48fbb2] = {
            'seedling': [
                0x20,
                0x10,
                _0x3967d8(0x475),
                0x4,
                0x6
            ],
            'young': [
                0x2e,
                0x1a,
                '#5aad3a',
                0x8,
                0x9
            ],
            'grow': [
                0x38,
                0x24,
                _0x3967d8(0x3c3),
                0x10,
                0xd
            ],
            'tall': [
                0x4a,
                0x1c,
                '#5aad3a',
                0xa,
                0xd
            ],
            'bud': [
                0x46,
                0x18,
                '#4c9a2a',
                0x8,
                0xb
            ],
            'budbig': [
                0x44,
                0x1e,
                _0x3967d8(0x272),
                0xc,
                0x9
            ],
            'bloom': [
                0x46,
                0x20,
                '#6faf34',
                0xe,
                0x9
            ],
            'ripe': [
                0x42,
                0x24,
                _0x3967d8(0x4dd),
                0x14,
                0x8
            ],
            'wilt': [
                0x32,
                0x28,
                _0x3967d8(0x34a),
                0x1e,
                0x9
            ],
            'wither': [
                0x2a,
                0x2a,
                _0x3967d8(0x24b),
                0x20,
                0x8
            ],
            'dead': [
                0x22,
                0x2c,
                _0x3967d8(0x2bb),
                0x1c,
                0x7
            ]
        }[_0x485512] || [
            0x20,
            0x10,
            '#6cc04a',
            0x4,
            0x6
        ];
        let _0x2041bf = '';
        for (let _0x5ce0ed = 0x0; _0x5ce0ed < _0x48fbb2; _0x5ce0ed++) {
            const _0x3fbce5 = _0x5ce0ed / (_0x48fbb2 - 0x1) * 0x2 - 0x1, _0x442abe = _0x385eb6 - _0x5ce0ed % 0x3 * 0x7;
            const _0x50e97b = 0x36 + _0x3fbce5 * _0x18d8af, _0x3b3f9f = 0x6c - _0x442abe + Math[_0x3967d8(0x4b6)](_0x3fbce5) * _0x131871 + _0x5ce0ed % 0x2 * 0x3;
            const _0x34f07c = 0x36 + _0x3fbce5 * _0x18d8af * 0.4, _0x1031bd = 0x6c - _0x442abe - 0xa;
            _0x2041bf += '<path\x20d=\x22M'['concat'](0x34 + _0x3fbce5 * 0x5, _0x3967d8(0x36b))[_0x3967d8(0x42a)](_0x34f07c - 1.6, '\x20')[_0x3967d8(0x42a)](_0x1031bd, '\x20')[_0x3967d8(0x42a)](_0x50e97b, '\x20')['concat'](_0x3b3f9f, 'Q')[_0x3967d8(0x42a)](_0x34f07c + 1.6, '\x20')[_0x3967d8(0x42a)](_0x1031bd + 0x3, '\x20')[_0x3967d8(0x42a)](0x38 + _0x3fbce5 * 0x5, _0x3967d8(0x463))[_0x3967d8(0x42a)](_0x533ae4, _0x3967d8(0x41f));
        }
        if (_0x485512 === 'bud')
            return _0x2041bf + [
                0x2c,
                0x36,
                0x40
            ][_0x3967d8(0x383)]((_0x32d0d0, _0x2d15cd) => _0x243e0a(_0x3967d8(0x1a0)[_0x3967d8(0x42a)](_0x32d0d0, '\x2076\x20')['concat'](_0x32d0d0, '\x2048'), _0x3967d8(0x3c3), 2.5) + _0x3e7609(_0x32d0d0, 0x28 + _0x2d15cd % 0x2 * -0x6, 3.5, 0xd, _0x3967d8(0x145), (_0x32d0d0 - 0x36) * 0.8))[_0x3967d8(0x432)]('');
        const _0x3afc5f = {
            'budbig': _0x3967d8(0x1fe),
            'bloom': '#dbe77a',
            'ripe': _0x3967d8(0x163),
            'wilt': '#cdb158',
            'wither': _0x3967d8(0x32c),
            'dead': _0x3967d8(0x227)
        }[_0x485512];
        if (!_0x3afc5f)
            return _0x2041bf;
        const _0x2d9376 = _0x485512 === _0x3967d8(0x2b6) ? _0x3967d8(0x2cd) : _0x3967d8(0x18d);
        const _0x2c39ce = {
            'budbig': 0x6,
            'bloom': 0x10,
            'ripe': 0x22,
            'wilt': 0x28,
            'wither': 0x2e,
            'dead': 0x2e
        }[_0x485512];
        const _0x57f316 = {
            'budbig': 0x14,
            'bloom': 0x12,
            'ripe': 0x16,
            'wilt': 0x2e,
            'wither': 0x36,
            'dead': 0x3e
        }[_0x485512];
        [
            [
                -0x16,
                0x8
            ],
            [
                -0x7,
                -0x4
            ],
            [
                0x9,
                0x0
            ],
            [
                0x17,
                0xa
            ]
        ][_0x3967d8(0x3c2)](([_0x8a3561, _0xb7d5f2]) => {
            const _0x26f3cd = _0x3967d8;
            const _0x1fedb4 = _0x8a3561 < 0x0 ? -0x1 : 0x1;
            const _0x5f57b8 = [
                    0x36 + _0x8a3561 * 0.15,
                    0x68
                ], _0x11addf = [
                    0x36 + _0x8a3561 * 0.7,
                    _0x57f316 + _0xb7d5f2 - 0x10
                ], _0x126c23 = [
                    0x36 + _0x8a3561 + _0x1fedb4 * _0x2c39ce * 0.45,
                    _0x57f316 + _0xb7d5f2 + _0x2c39ce
                ];
            _0x2041bf += _0x243e0a('M'[_0x26f3cd(0x42a)](_0x5f57b8, 'Q')[_0x26f3cd(0x42a)](_0x11addf, '\x20')[_0x26f3cd(0x42a)](_0x126c23), _0x533ae4, 1.6);
            for (let _0x30b95e = 0x0; _0x30b95e < 0x6; _0x30b95e++) {
                const _0x4c9399 = 0.5 + _0x30b95e * 0.1, _0x5b9982 = 0x1 - _0x4c9399;
                const _0x7d7bd8 = _0x5b9982 * _0x5b9982 * _0x5f57b8[0x0] + 0x2 * _0x5b9982 * _0x4c9399 * _0x11addf[0x0] + _0x4c9399 * _0x4c9399 * _0x126c23[0x0], _0x52bfcc = _0x5b9982 * _0x5b9982 * _0x5f57b8[0x1] + 0x2 * _0x5b9982 * _0x4c9399 * _0x11addf[0x1] + _0x4c9399 * _0x4c9399 * _0x126c23[0x1];
                const _0x304d55 = _0x30b95e % 0x2 ? 0x1 : -0x1, _0x463969 = _0x485512 === 'budbig' ? 0x7 : 0xd - _0x30b95e;
                const _0x4d800b = _0x7d7bd8 + _0x304d55 * 0x4 + _0x1fedb4 * 0x2, _0x17a171 = _0x52bfcc + (_0x485512 === _0x26f3cd(0x35c) ? -_0x463969 : _0x463969);
                _0x2041bf += _0x243e0a('M'[_0x26f3cd(0x42a)](_0x7d7bd8, '\x20')['concat'](_0x52bfcc, 'Q')[_0x26f3cd(0x42a)](_0x4d800b, '\x20')[_0x26f3cd(0x42a)](_0x52bfcc, '\x20')['concat'](_0x4d800b, '\x20')[_0x26f3cd(0x42a)](_0x17a171), _0x533ae4, 0.8);
                [
                    0.35,
                    0.65,
                    0x1
                ][_0x26f3cd(0x3c2)]((_0x37efe6, _0x5518c8) => {
                    const _0x853d3a = _0x26f3cd;
                    const _0x2d976e = _0x7d7bd8 + (_0x4d800b - _0x7d7bd8) * Math[_0x853d3a(0x499)](_0x37efe6) + (_0x5518c8 % 0x2 ? 1.6 : -0x1), _0x26e0f6 = _0x52bfcc + (_0x17a171 - _0x52bfcc) * _0x37efe6;
                    _0x2041bf += _0x853d3a(0x3c9)[_0x853d3a(0x42a)](_0x2d976e['toFixed'](0x1), _0x853d3a(0x20a))[_0x853d3a(0x42a)](_0x26e0f6[_0x853d3a(0x419)](0x1), _0x853d3a(0x2de))[_0x853d3a(0x42a)](_0x3afc5f, _0x853d3a(0x45c))['concat'](_0x2d9376, _0x853d3a(0x2d3))[_0x853d3a(0x42a)](_0x304d55 * -0x12, '\x20')[_0x853d3a(0x42a)](_0x2d976e[_0x853d3a(0x419)](0x1), '\x20')[_0x853d3a(0x42a)](_0x26e0f6[_0x853d3a(0x419)](0x1), ')\x22/>');
                    if (_0x485512 === _0x853d3a(0x3ce) && _0x5518c8 === 0x1 && _0x30b95e % 0x2)
                        _0x2041bf += _0x853d3a(0x2d8)[_0x853d3a(0x42a)](_0x2d976e + 0x3, _0x853d3a(0x20a))[_0x853d3a(0x42a)](_0x26e0f6, _0x853d3a(0x3f7));
                });
            }
        });
        return _0x2041bf;
    }
    function _0x5c9b83(_0x10badb, _0x5c14e0, _0x138055, _0x28d08c, _0x53029f) {
        const _0x51d8b0 = _0x5d0482;
        return _0x243e0a('M'['concat'](_0x10badb, '\x20')[_0x51d8b0(0x42a)](_0x5c14e0, 'q')[_0x51d8b0(0x42a)](_0x138055 * 0xe * _0x28d08c, '\x20')[_0x51d8b0(0x42a)](-0x7 * _0x28d08c, '\x20')[_0x51d8b0(0x42a)](_0x138055 * 0x1c * _0x28d08c, '\x20')[_0x51d8b0(0x42a)](-0x1 * _0x28d08c), _0x51d8b0(0x324), 1.4) + _0x2420e1(_0x10badb + _0x138055 * 0x9 * _0x28d08c, _0x5c14e0 - 0x4 * _0x28d08c, _0x138055 * _0x28d08c * 0.5, _0x53029f, -0x37) + _0x2420e1(_0x10badb + _0x138055 * 0xe * _0x28d08c, _0x5c14e0 - 0x4 * _0x28d08c, _0x138055 * _0x28d08c * 0.5, _0x53029f, 0x2d) + _0x2420e1(_0x10badb + _0x138055 * 0x15 * _0x28d08c, _0x5c14e0 - 0x4 * _0x28d08c, _0x138055 * _0x28d08c * 0.45, _0x53029f, -0x32) + _0x2420e1(_0x10badb + _0x138055 * 0x1b * _0x28d08c, _0x5c14e0 - 0x1 * _0x28d08c, _0x138055 * _0x28d08c * 0.55, _0x53029f, 0x5);
    }
    function _0x4e9161(_0x4b3358) {
        const _0x220302 = _0x5d0482;
        const _0x2b5ecb = {
            'wilt': [
                _0x220302(0x328),
                _0x220302(0x239),
                0x1c
            ],
            'wither': [
                _0x220302(0x368),
                _0x220302(0x4ab),
                0xe
            ],
            'dead': [
                _0x220302(0x3ca),
                _0x220302(0x305),
                0x0
            ]
        }[_0x4b3358];
        const _0x22ad49 = _0x2b5ecb ? _0x2b5ecb[0x0] : _0x220302(0x1ad), _0x186da4 = _0x2b5ecb ? _0x2b5ecb[0x1] : _0x220302(0x272);
        const _0x5729d6 = {
            'seedling': 0x52,
            'young': 0x44,
            'grow': 0x34
        }[_0x4b3358] || 0x1e;
        const _0x307942 = _0x4b3358 === _0x220302(0x3bd) || _0x4b3358 === 'young';
        let _0x1590cc = _0x307942 ? '' : _0x243e0a(_0x220302(0x32b), _0x220302(0x3f4), 3.5) + _0x243e0a('M63\x20109L64\x2020', _0x220302(0x435), 0.8);
        const _0x452300 = _0x2b5ecb ? _0x220302(0x3cd)[_0x220302(0x42a)](_0x5729d6 + 0x16) : 'Q55\x20'['concat'](_0x5729d6 + 0x14, _0x220302(0x1c2))[_0x220302(0x42a)](_0x5729d6);
        _0x1590cc += _0x243e0a(_0x220302(0x242)['concat']((0x6c + _0x5729d6) / 0x2 + 0xc, _0x220302(0x30a))[_0x220302(0x42a)]((0x6c + _0x5729d6) / 0x2, _0x220302(0x1e1))['concat']((0x6c + _0x5729d6) / 0x2 - 0x8)['concat'](_0x452300), _0x22ad49, _0x307942 ? 0x3 : 4.5);
        const _0x287ba6 = {
            'seedling': [
                [
                    0x5c,
                    0.5
                ],
                [
                    0x54,
                    0.45
                ]
            ],
            'young': [
                [
                    0x60,
                    0.8
                ],
                [
                    0x54,
                    0.75
                ],
                [
                    0x48,
                    0.55
                ]
            ],
            'grow': [
                [
                    0x60,
                    0x1
                ],
                [
                    0x52,
                    0x1
                ],
                [
                    0x44,
                    0.85
                ],
                [
                    0x38,
                    0.6
                ]
            ]
        }[_0x4b3358] || (_0x4b3358 === _0x220302(0x31d) ? [
            [
                0x5c,
                0.6
            ],
            [
                0x46,
                0.5
            ]
        ] : [
            [
                0x62,
                1.1
            ],
            [
                0x52,
                1.15
            ],
            [
                0x42,
                0x1
            ],
            [
                0x32,
                0.85
            ],
            [
                0x26,
                0.65
            ]
        ]);
        _0x287ba6[_0x220302(0x3c2)](([_0x49acb2, _0x248999], _0x2988e7) => {
            const _0x148138 = _0x220302;
            const _0x5e9321 = _0x2988e7 % 0x2 ? 0x1 : -0x1, _0x2c945a = _0x2b5ecb ? 0xa : 0x0;
            _0x1590cc += _0x5c9b83(0x36, _0x49acb2 + _0x2c945a, _0x5e9321, _0x248999, _0x186da4) + (_0x2988e7 < 0x3 && !_0x307942 && _0x4b3358 !== _0x148138(0x31d) ? _0x5c9b83(0x36, _0x49acb2 - 0x7 + _0x2c945a, -_0x5e9321, _0x248999 * 0.6, _0x186da4) : '');
        });
        if (!_0x307942)
            _0x1590cc += _0x243e0a('M52\x2074Q60\x2071\x2066\x2074M52\x2046Q60\x2043\x2066\x2046', '#e8dcc0', 1.5);
        const _0x11ddeb = [
            [
                0x22,
                0x42
            ],
            [
                0x4a,
                0x4e
            ],
            [
                0x46,
                0x2e
            ],
            [
                0x28,
                0x5a
            ]
        ];
        const _0x576633 = _0x1dd81c => _0x11ddeb[_0x220302(0x383)](([_0x430cf8, _0x4464c3]) => _0x243e0a(_0x220302(0x1d2)[_0x220302(0x42a)](_0x4464c3 - 0xe, 'Q')[_0x220302(0x42a)](_0x430cf8, '\x20')['concat'](_0x4464c3 - 0x12, '\x20')[_0x220302(0x42a)](_0x430cf8, '\x20')[_0x220302(0x42a)](_0x4464c3 - 0x6), _0x22ad49, 1.8) + _0x1dd81c(_0x430cf8, _0x4464c3))[_0x220302(0x432)]('');
        if (_0x4b3358 === _0x220302(0x206))
            _0x1590cc += _0x576633((_0x584c24, _0x5d83e3) => [
                [
                    -0x4,
                    -0x5
                ],
                [
                    0x3,
                    -0x3
                ],
                [
                    0x0,
                    0x2
                ]
            ][_0x220302(0x383)](_0x1f9c8b => _0x3e7609(_0x584c24 + _0x1f9c8b[0x0], _0x5d83e3 + _0x1f9c8b[0x1], 2.2, 3.2, 'url(#fgr)'))[_0x220302(0x432)](''));
        if (_0x4b3358 === _0x220302(0x35c))
            _0x1590cc += _0x576633((_0x3c2418, _0x182364) => [
                [
                    -0x6,
                    -0x4
                ],
                [
                    0x5,
                    -0x2
                ],
                [
                    0x0,
                    0x5
                ]
            ]['map'](_0x178c9a => _0x3e7609(_0x3c2418 + _0x178c9a[0x0], _0x182364 + _0x178c9a[0x1], 0x3, 4.5, '#ffd43b') + '<path\x20d=\x22M'[_0x220302(0x42a)](_0x3c2418 + _0x178c9a[0x0] - 0x4, '\x20')['concat'](_0x182364 + _0x178c9a[0x1] - 0x2, 'l2\x209\x202-6\x202\x206\x202-9Z\x22\x20fill=\x22#3c7a22\x22/>'))[_0x220302(0x432)](''));
        if (_0x4b3358 === _0x220302(0x3ce))
            _0x1590cc += _0x576633((_0x3636b5, _0x2ff391) => [
                [
                    -0x7,
                    -0x3
                ],
                [
                    0x6,
                    -0x1
                ],
                [
                    -0x1,
                    0x8
                ]
            ]['map'](_0x1216ab => _0x220302(0x4bd)[_0x220302(0x42a)](_0x3636b5 + _0x1216ab[0x0], '\x20')[_0x220302(0x42a)](_0x2ff391 + _0x1216ab[0x1], _0x220302(0x4a0))[_0x220302(0x42a)](_0x3636b5 + _0x1216ab[0x0], _0x220302(0x20a))['concat'](_0x2ff391 + _0x1216ab[0x1], '\x22\x20r=\x221.8\x22\x20fill=\x22#e8890c\x22/>'))['join'](''));
        if (_0x4b3358 === 'ripe')
            _0x1590cc += _0x576633((_0x214961, _0x3acece) => _0x2458b2(_0x214961 - 0x6, _0x3acece, 6.5) + _0x2458b2(_0x214961 + 0x6, _0x3acece + 0x2, 0x6, 'url(#for)') + _0x2458b2(_0x214961, _0x3acece + 0x9, 0x7) + (_0x214961 > 0x3c ? _0x2458b2(_0x214961 + 0x3, _0x3acece - 0x7, 0x5, _0x220302(0x1e0)) : ''));
        if (_0x4b3358 === _0x220302(0x185))
            _0x1590cc += _0x2458b2(0x24, 0x54, 0x8, _0x220302(0x13d)) + _0x2458b2(0x4a, 0x5c, 0x7) + _0x2458b2(0x1e, 0x6b, 0x6);
        if (_0x4b3358 === 'wither' || _0x4b3358 === 'dead')
            _0x1590cc += _0x2458b2(0x22, 0x6c, 0x6, '#8a3a26') + _0x2458b2(0x4c, 0x6c, 0x5, '#6e3020');
        return _0x1590cc;
    }
    function _0x296742(_0x999486, _0x1e188b, _0x12c300, _0x1c3ecc, _0x44086a) {
        const _0x5e7818 = _0x5d0482;
        const _0x4ec62d = _0x5e7818(0x433)[_0x5e7818(0x42a)](_0x1c3ecc, ')');
        let _0x14ba84 = '';
        for (let _0x2b0cce = 0x0; _0x2b0cce < _0x44086a; _0x2b0cce++) {
            const _0x5cc3a0 = _0x12c300 * Math[_0x5e7818(0x499)]((_0x2b0cce + 0.5) / _0x44086a), _0x5ade7a = _0x2b0cce * 2.39996;
            _0x14ba84 += _0x5e7818(0x4bd)[_0x5e7818(0x42a)]((_0x999486 + _0x5cc3a0 * Math[_0x5e7818(0x26e)](_0x5ade7a))[_0x5e7818(0x419)](0x1), '\x20')[_0x5e7818(0x42a)]((_0x1e188b + _0x5cc3a0 * Math[_0x5e7818(0x141)](_0x5ade7a) * 0.85)['toFixed'](0x1), _0x5e7818(0x17e))[_0x5e7818(0x42a)](_0x2b0cce * 0x43 % 0x168, _0x5e7818(0x218))[_0x5e7818(0x42a)](_0x4ec62d, _0x5e7818(0x30c));
        }
        return _0x14ba84;
    }
    function _0x4ac818(_0x1b2acc) {
        const _0x30a60d = _0x5d0482;
        if (_0x1b2acc === _0x30a60d(0x3bd))
            return _0x243e0a(_0x30a60d(0x35b), 'url(#fbark)', 0x3) + _0x2420e1(0x36, 0x5c, -0.6, _0x30a60d(0x272), 0xf) + _0x2420e1(0x36, 0x58, 0.65, '#5aad3a', -0x19) + _0x2420e1(0x36, 0x52, -0.5, '#5aad3a', 0x2d) + _0x2420e1(0x36, 0x52, 0.5, _0x30a60d(0x272), -0x37);
        if (_0x1b2acc === _0x30a60d(0x4c7))
            return _0x243e0a(_0x30a60d(0x491), _0x30a60d(0x3f4), 3.5) + [
                [
                    0x28,
                    0x4e
                ],
                [
                    0x44,
                    0x44
                ],
                [
                    0x36,
                    0x40
                ],
                [
                    0x35,
                    0x4c
                ]
            ][_0x30a60d(0x383)](([_0x412b2f, _0x13fa96]) => _0x296742(_0x412b2f, _0x13fa96, 0x9, 'fl', 0x9))['join']('');
        const _0x385f94 = '<path\x20d=\x22M41\x20110Q51\x20104\x2049\x2092Q52\x2078\x2047\x2062L54\x2070L55\x2054L58\x2070L66\x2060Q58\x2080\x2060\x2092Q58\x20104\x2068\x20110Q60\x20108\x2055\x20111Q50\x20107\x2041\x20110Z\x22\x20fill=\x22url(#fbark)\x22/>' + _0x243e0a(_0x30a60d(0x3e2), _0x30a60d(0x311), 0.8);
        const _0x5741b4 = _0x243e0a(_0x30a60d(0x1a8), 'url(#fbark)', 3.5);
        if (_0x1b2acc === 'dead')
            return _0x385f94 + _0x5741b4 + _0x243e0a(_0x30a60d(0x46f), _0x30a60d(0x37a), 1.8);
        const _0x492b81 = {
            'grow': 0.65,
            'tall': 0.9
        }[_0x1b2acc] || 0x1;
        const _0x3f404a = {
            'wilt': 'fw',
            'wither': 'fd'
        }[_0x1b2acc] || 'fl';
        const _0x89cc8 = _0x1b2acc === _0x30a60d(0x1ca) ? [
            [
                0x1e,
                0x34,
                0xc,
                0xe
            ],
            [
                0x4c,
                0x32,
                0xb,
                0xc
            ],
            [
                0x36,
                0x20,
                0xd,
                0x10
            ]
        ] : [
            [
                0x20,
                0x3a,
                0x14,
                0x22
            ],
            [
                0x4c,
                0x38,
                0x14,
                0x22
            ],
            [
                0x36,
                0x24,
                0x19,
                0x30
            ],
            [
                0x36,
                0x3c,
                0x16,
                0x24
            ],
            [
                0x26,
                0x28,
                0x10,
                0x14
            ],
            [
                0x48,
                0x28,
                0x10,
                0x14
            ]
        ];
        const _0x73392a = {
            'fw': _0x30a60d(0x3af),
            'fd': '#6a5024'
        }[_0x3f404a] || _0x30a60d(0x2d5);
        const _0x4cc6ec = _0x1b2acc === _0x30a60d(0x1ca) ? '' : _0x89cc8[_0x30a60d(0x383)](_0x458850 => _0x30a60d(0x2d8)[_0x30a60d(0x42a)](_0x458850[0x0], _0x30a60d(0x20a))[_0x30a60d(0x42a)](_0x458850[0x1], _0x30a60d(0x408))[_0x30a60d(0x42a)](_0x458850[0x2] * 0.85, _0x30a60d(0x442))[_0x30a60d(0x42a)](_0x73392a, _0x30a60d(0x41f)))[_0x30a60d(0x432)]('');
        let _0x9b3eef = _0x385f94 + '<g\x20transform=\x22translate(54\x2072)\x20scale('['concat'](_0x492b81, _0x30a60d(0x138))[_0x30a60d(0x42a)](_0x5741b4)[_0x30a60d(0x42a)](_0x4cc6ec)[_0x30a60d(0x42a)](_0x89cc8[_0x30a60d(0x383)](_0x578f5e => _0x296742(_0x578f5e[0x0], _0x578f5e[0x1], _0x578f5e[0x2], _0x3f404a, _0x578f5e[0x3]))[_0x30a60d(0x432)](''), '</g>');
        const _0x5e3b85 = [
            [
                0x1e,
                0x3a
            ],
            [
                0x48,
                0x32
            ],
            [
                0x34,
                0x1e
            ],
            [
                0x2e,
                0x36
            ],
            [
                0x4e,
                0x42
            ],
            [
                0x3e,
                0x44
            ],
            [
                0x24,
                0x28
            ]
        ];
        if (_0x1b2acc === _0x30a60d(0x206))
            _0x9b3eef += _0x5e3b85[_0x30a60d(0x383)](([_0x7fca7, _0x1c3175]) => [
                [
                    -0x3,
                    0x0
                ],
                [
                    0x3,
                    -0x2
                ],
                [
                    0x0,
                    0x4
                ]
            ][_0x30a60d(0x383)](_0x5a9830 => _0x3e7609(_0x7fca7 + _0x5a9830[0x0], _0x1c3175 + _0x5a9830[0x1], 2.2, 2.8, _0x30a60d(0x3d8)))[_0x30a60d(0x432)](''))[_0x30a60d(0x432)]('');
        if (_0x1b2acc === 'budbig')
            _0x9b3eef += _0x5e3b85[_0x30a60d(0x383)](([_0x103a9d, _0x22f9d4]) => [
                [
                    -0x4,
                    0x0
                ],
                [
                    0x4,
                    -0x2
                ],
                [
                    0x0,
                    0x5
                ]
            ][_0x30a60d(0x383)](_0x17c7c5 => _0x3e7609(_0x103a9d + _0x17c7c5[0x0], _0x22f9d4 + _0x17c7c5[0x1], 3.5, 4.2, _0x30a60d(0x20d)) + _0x3e7609(_0x103a9d + _0x17c7c5[0x0], _0x22f9d4 + _0x17c7c5[0x1] + 3.5, 2.8, 1.6, _0x30a60d(0x30b)))[_0x30a60d(0x432)](''))[_0x30a60d(0x432)]('');
        if (_0x1b2acc === 'bloom')
            _0x9b3eef += _0x5e3b85['map'](([_0x566330, _0x5c3581]) => _0x1bd425(_0x566330 - 0x4, _0x5c3581, _0x30a60d(0x317), _0x30a60d(0x258), 3.6) + _0x1bd425(_0x566330 + 0x4, _0x5c3581 + 0x4, _0x30a60d(0x1b9), _0x30a60d(0x258), 0x3))['join']('');
        if (_0x1b2acc === _0x30a60d(0x2b6))
            _0x9b3eef += _0x5e3b85[_0x30a60d(0x383)](_0x522d12 => _0x508a5a(_0x522d12[0x0], _0x522d12[0x1], 7.5))[_0x30a60d(0x432)]('') + _0x508a5a(0x1e, 0x6a, 5.5);
        if (_0x1b2acc === _0x30a60d(0x185))
            _0x9b3eef += _0x508a5a(0x22, 0x40, 0x6) + _0x508a5a(0x46, 0x44, 0x6) + _0x508a5a(0x1c, 0x6b, 5.5) + _0x508a5a(0x50, 0x6c, 0x5);
        if (_0x1b2acc === _0x30a60d(0x1ca))
            _0x9b3eef += _0x3e7609(0x20, 0x6c, 0x6, 0x4, _0x30a60d(0x262)) + _0x3e7609(0x4c, 0x6d, 0x6, 0x4, _0x30a60d(0x487)) + _0x3e7609(0x42, 0x6b, 0x4, 0x3, '#7a3a24');
        return _0x9b3eef;
    }
    function _0x5731ca(_0x578f42) {
        const _0xa9da5f = _0x5d0482;
        const _0x5bb2ce = {
            'wilt': [
                '#8f9436',
                _0xa9da5f(0x281),
                0x16
            ],
            'wither': [
                _0xa9da5f(0x165),
                _0xa9da5f(0x42e),
                0x22
            ],
            'dead': [
                _0xa9da5f(0x481),
                _0xa9da5f(0x2c5),
                0x2a
            ]
        }[_0x578f42];
        const _0x435faa = _0x5bb2ce ? _0x5bb2ce[0x0] : '#4c8f2a', _0x2ddd68 = _0x5bb2ce ? _0x5bb2ce[0x1] : _0xa9da5f(0x345), _0x2fdfb8 = _0x5bb2ce ? _0x5bb2ce[0x2] : 0x0;
        const _0xe08dc1 = {
            'seedling': 0x54,
            'young': 0x46,
            'grow': 0x36,
            'tall': 0x1e,
            'wilt': 0x22,
            'wither': 0x2c,
            'dead': 0x34
        }[_0x578f42] || 0x1c;
        let _0x4f8250 = _0x243e0a(_0xa9da5f(0x2da)[_0xa9da5f(0x42a)]((0x6c + _0xe08dc1) / 0x2, '\x20')['concat'](_0x5bb2ce ? 0x3c : 0x36, '\x20')[_0xa9da5f(0x42a)](_0xe08dc1), _0x435faa, _0x578f42 === 'seedling' ? 3.5 : 0x6);
        const _0x5a4627 = {
            'seedling': 0x3,
            'young': 0x4,
            'grow': 0x5,
            'dead': 0x4
        }[_0x578f42] || 0x6;
        for (let _0x3b07d4 = 0x0; _0x3b07d4 < _0x5a4627; _0x3b07d4++) {
            const _0x535e28 = _0x3b07d4 % 0x2 ? 0x1 : -0x1, _0x137c80 = 0x66 - _0x3b07d4 * (0x66 - _0xe08dc1) / _0x5a4627;
            const _0x415cd4 = _0x578f42 === _0xa9da5f(0x3bd) ? 0x10 : 0x22 - _0x3b07d4 * 0x2, _0x294046 = _0x137c80 - 0xe + _0x2fdfb8 + (_0x578f42 === _0xa9da5f(0x3bd) ? 0x6 : 0x0);
            _0x4f8250 += _0xa9da5f(0x1fc)['concat'](_0x137c80, 'Q')[_0xa9da5f(0x42a)](0x36 + _0x535e28 * _0x415cd4 * 0.5, '\x20')[_0xa9da5f(0x42a)](_0x137c80 - 0x1c, '\x20')[_0xa9da5f(0x42a)](0x36 + _0x535e28 * _0x415cd4, '\x20')[_0xa9da5f(0x42a)](_0x294046, 'Q')['concat'](0x36 + _0x535e28 * _0x415cd4 * 0.45, '\x20')[_0xa9da5f(0x42a)](_0x137c80 - 0x10, _0xa9da5f(0x1e1))[_0xa9da5f(0x42a)](_0x137c80 - 0x7, _0xa9da5f(0x344))['concat'](_0x2ddd68, '\x22\x20stroke=\x22')[_0xa9da5f(0x42a)](_0x435faa, '\x22\x20stroke-width=\x220.6\x22/>') + _0x243e0a(_0xa9da5f(0x1d2)[_0xa9da5f(0x42a)](_0x137c80 - 0x3, 'Q')['concat'](0x36 + _0x535e28 * _0x415cd4 * 0.48, '\x20')[_0xa9da5f(0x42a)](_0x137c80 - 0x16, '\x20')[_0xa9da5f(0x42a)](0x36 + _0x535e28 * _0x415cd4, '\x20')[_0xa9da5f(0x42a)](_0x294046), _0xa9da5f(0x334), 0.7);
        }
        const _0x540fb4 = {
            'bud': _0xa9da5f(0x2a8),
            'budbig': '#c9d86a',
            'bloom': _0xa9da5f(0x2f7),
            'ripe': _0xa9da5f(0x412),
            'wilt': _0xa9da5f(0x2a3),
            'wither': '#a8884a'
        }[_0x578f42];
        if (_0x540fb4)
            _0x4f8250 += [
                -0xc,
                -0x6,
                0x0,
                0x6,
                0xc
            ]['map'](_0x8736c9 => _0x243e0a('M'['concat'](_0x5bb2ce ? 0x3c : 0x36, '\x20')[_0xa9da5f(0x42a)](_0xe08dc1, 'q')[_0xa9da5f(0x42a)](_0x8736c9 * 0.3, '\x20-10\x20')[_0xa9da5f(0x42a)](_0x8736c9, '\x20')[_0xa9da5f(0x42a)](_0x5bb2ce ? -0x2 : -0x10 + Math[_0xa9da5f(0x4b6)](_0x8736c9) / 0x2), _0x540fb4, 0x2))[_0xa9da5f(0x432)]('');
        const _0x21f6a1 = (_0x3c11b2, _0xa8abd2, _0x296f07, _0x497948) => {
            const _0x1585d9 = _0xa9da5f;
            let _0x42079e = '';
            if (_0x497948)
                for (let _0x4d0d42 = 0x0; _0x4d0d42 < 0x6; _0x4d0d42++)
                    for (let _0x3f836b = -0x1; _0x3f836b <= 0x1; _0x3f836b++)
                        _0x42079e += _0x3e7609(_0x3f836b * 3.6, -0xc + _0x4d0d42 * 4.4, 1.9, 2.3, _0x4d0d42 % 0x2 === _0x3f836b * _0x3f836b ? '#ffd83a' : _0x1585d9(0x476));
            return '<g\x20transform=\x22translate('[_0x1585d9(0x42a)](_0x3c11b2, '\x20')[_0x1585d9(0x42a)](_0xa8abd2, _0x1585d9(0x17e))[_0x1585d9(0x42a)](_0x296f07, _0x1585d9(0x1d0))[_0x1585d9(0x42a)](_0x3e7609(0x0, 0x0, 0x7, 0x11, _0x497948 ? _0x1585d9(0x30e) : _0x1585d9(0x1e0)))[_0x1585d9(0x42a)](_0x42079e, _0x1585d9(0x45d))[_0x1585d9(0x42a)](_0x5bb2ce ? _0x2ddd68 : _0x1585d9(0x48b), _0x1585d9(0x41f))['concat'](_0x243e0a(_0x1585d9(0x214), _0x497948 ? '#a0522d' : _0x1585d9(0x23c), 0x1), _0x1585d9(0x359));
        };
        if (_0x578f42 === 'budbig')
            _0x4f8250 += _0x21f6a1(0x2a, 0x46, -0x1c, ![]);
        if (_0x578f42 === _0xa9da5f(0x3ce))
            _0x4f8250 += _0x21f6a1(0x29, 0x46, -0x1c, ![]) + _0x21f6a1(0x44, 0x3a, 0x1c, ![]);
        if (_0x578f42 === _0xa9da5f(0x2b6))
            _0x4f8250 += _0x21f6a1(0x27, 0x46, -0x1e, !![]) + _0x21f6a1(0x46, 0x38, 0x1e, !![]);
        if (_0x578f42 === 'wilt' || _0x578f42 === _0xa9da5f(0x1ca))
            _0x4f8250 += _0x21f6a1(0x28, 0x54, -0x46, _0x578f42 === _0xa9da5f(0x185));
        return _0x4f8250;
    }
    const _0x4ed9f8 = (_0x2ab882, _0x5f2ed1, _0x32b564, _0x24c4bb = 'url(#fred)') => _0x5d0482(0x413)[_0x5d0482(0x42a)](_0x2ab882, '\x20')['concat'](_0x5f2ed1, _0x5d0482(0x424))[_0x5d0482(0x42a)](_0x32b564 / 0xa, _0x5d0482(0x376))[_0x5d0482(0x42a)](_0x24c4bb, _0x5d0482(0x41f))[_0x5d0482(0x42a)]([
        [
            -0x5,
            -0x2
        ],
        [
            0x1,
            -0x1
        ],
        [
            0x6,
            -0x3
        ],
        [
            -0x2,
            0x4
        ],
        [
            0x4,
            0x4
        ],
        [
            0x0,
            0x8
        ]
    ][_0x5d0482(0x383)](_0x4a71e0 => _0x3e7609(_0x4a71e0[0x0], _0x4a71e0[0x1], 0.8, 1.3, _0x5d0482(0x2f7)))['join'](''), _0x5d0482(0x2af));
    function _0x554670(_0x56a7ec) {
        const _0x5c7249 = _0x5d0482;
        const _0x566859 = {
            'wilt': 'fw',
            'wither': 'fd',
            'dead': 'fd'
        }[_0x56a7ec] || 'fl';
        const _0x369570 = {
            'wilt': _0x5c7249(0x328),
            'wither': _0x5c7249(0x368),
            'dead': _0x5c7249(0x3ca)
        }[_0x56a7ec] || _0x5c7249(0x1ad);
        const _0x2390e5 = {
            'seedling': 0.5,
            'young': 0.7,
            'grow': 0.85,
            'dead': 0.7,
            'wither': 0.85
        }[_0x56a7ec] || 0x1;
        const _0x6d67c0 = _0x56a7ec === 'seedling' ? [
            [
                -0xc,
                0x5a
            ],
            [
                0xc,
                0x58
            ]
        ] : _0x56a7ec === _0x5c7249(0x4c7) ? [
            [
                -0x14,
                0x5a
            ],
            [
                0x0,
                0x4e
            ],
            [
                0x14,
                0x58
            ]
        ] : [
            [
                -0x1e,
                0x5c
            ],
            [
                0x1e,
                0x5a
            ],
            [
                -0x12,
                0x48
            ],
            [
                0x12,
                0x46
            ],
            [
                0x0,
                0x3c
            ]
        ];
        const _0x416cbe = {
            'wilt': 0xc,
            'wither': 0x14,
            'dead': 0x1a
        }[_0x56a7ec] || 0x0;
        let _0x4527f0 = '';
        _0x6d67c0['forEach'](([_0x4d35b2, _0x1ec927]) => {
            const _0x11466a = _0x5c7249;
            const _0x3b51e1 = 0x36 + _0x4d35b2, _0x4a036b = Math['min'](0x66, _0x1ec927 + _0x416cbe);
            _0x4527f0 += _0x243e0a(_0x11466a(0x273)[_0x11466a(0x42a)](0x36 + _0x4d35b2 * 0.4, '\x20')[_0x11466a(0x42a)](_0x4a036b - 0x8, '\x20')[_0x11466a(0x42a)](_0x3b51e1, '\x20')['concat'](_0x4a036b), _0x369570, 1.8);
            [
                -0x91,
                -0x5a,
                -0x23
            ][_0x11466a(0x3c2)](_0x5d90a3 => {
                const _0x2074fe = _0x11466a;
                _0x4527f0 += '<path\x20transform=\x22translate('[_0x2074fe(0x42a)](_0x3b51e1, '\x20')[_0x2074fe(0x42a)](_0x4a036b, _0x2074fe(0x17e))[_0x2074fe(0x42a)](_0x5d90a3, _0x2074fe(0x424))[_0x2074fe(0x42a)](_0x2390e5, ')\x22\x20d=\x22M0\x200C3-9\x2014-12\x2017-7L20-6L18-3L22\x200L18\x203L20\x206L17\x207C14\x2012\x203\x209\x200\x200Z\x22\x20fill=\x22url(#')[_0x2074fe(0x42a)](_0x566859, ')\x22\x20stroke=\x22#2c4f1c\x22\x20stroke-width=\x220.6\x22/>');
            });
        });
        const _0x453bc5 = [
            [
                0x1e,
                0x5c
            ],
            [
                0x4e,
                0x5a
            ],
            [
                0x36,
                0x58
            ],
            [
                0x2a,
                0x64
            ],
            [
                0x44,
                0x65
            ]
        ];
        if (_0x56a7ec === _0x5c7249(0x206))
            _0x4527f0 += _0x453bc5[_0x5c7249(0x335)](0x0, 0x3)[_0x5c7249(0x383)](_0x5afc1f => _0x3e7609(_0x5afc1f[0x0], _0x5afc1f[0x1] - 0x6, 3.5, 4.5, _0x5c7249(0x1e0)))[_0x5c7249(0x432)]('');
        if (_0x56a7ec === _0x5c7249(0x35c))
            _0x4527f0 += _0x453bc5[_0x5c7249(0x383)](_0x3eb19f => _0x3e7609(_0x3eb19f[0x0], _0x3eb19f[0x1] - 0x4, 4.5, 0x4, _0x5c7249(0x317)) + _0x3e7609(_0x3eb19f[0x0], _0x3eb19f[0x1], 3.5, 0x3, _0x5c7249(0x30b)))['join']('');
        if (_0x56a7ec === 'bloom')
            _0x4527f0 += _0x453bc5[_0x5c7249(0x383)](_0x34a466 => _0x1bd425(_0x34a466[0x0], _0x34a466[0x1] - 0x4, _0x5c7249(0x317), _0x5c7249(0x2a0), 0x5))[_0x5c7249(0x432)]('');
        if (_0x56a7ec === 'ripe')
            _0x4527f0 += _0x453bc5['map'](_0x43af85 => _0x4ed9f8(_0x43af85[0x0], _0x43af85[0x1], 0x8))[_0x5c7249(0x432)]('');
        if (_0x56a7ec === _0x5c7249(0x185))
            _0x4527f0 += _0x4ed9f8(0x20, 0x66, 0x6) + _0x4ed9f8(0x4a, 0x67, 0x6);
        if (_0x56a7ec === _0x5c7249(0x1ca) || _0x56a7ec === _0x5c7249(0x31d))
            _0x4527f0 += _0x4ed9f8(0x22, 0x6a, 4.5, '#7a3424') + _0x4ed9f8(0x4a, 0x6b, 0x4, _0x5c7249(0x1f5));
        return _0x4527f0;
    }
    function _0x4561f1(_0x1440cc) {
        const _0x2d0301 = _0x5d0482;
        const _0x101b85 = {
            'wilt': 'fw',
            'wither': 'fd',
            'dead': 'fd'
        }[_0x1440cc] || 'fl';
        const _0x49e9ad = {
            'wilt': 0x16,
            'wither': 0x22,
            'dead': 0x2e
        }[_0x1440cc] || 0x0;
        const _0x5dbf16 = {
            'seedling': 0x56,
            'young': 0x4a,
            'grow': 0x3c,
            'tall': 0x2a,
            'dead': 0x3c
        }[_0x1440cc] || 0x2c;
        const _0x312e00 = {
            'seedling': 0.45,
            'young': 0.65,
            'grow': 0.85,
            'dead': 0.8
        }[_0x1440cc] || 0x1;
        let _0x5e55f5 = _0x243e0a(_0x2d0301(0x2da)[_0x2d0301(0x42a)]((0x6c + _0x5dbf16) / 0x2, _0x2d0301(0x1e1))[_0x2d0301(0x42a)](_0x5dbf16), _0x1440cc === _0x2d0301(0x31d) ? _0x2d0301(0x3ca) : _0x2d0301(0x33e), 0x9 * Math[_0x2d0301(0x247)](0.6, _0x312e00));
        const _0x2a4f6a = _0x1440cc === _0x2d0301(0x3bd) ? [
            -0x32,
            0x32
        ] : _0x1440cc === _0x2d0301(0x31d) ? [
            -0x41,
            0x46
        ] : [
            -0x48,
            -0x28,
            0x0,
            0x2a,
            0x4a
        ];
        _0x2a4f6a['forEach'](_0x2d1029 => {
            const _0x3f8f4e = _0x2d0301;
            const _0x292265 = _0x2d1029 + (_0x2d1029 < 0x0 ? -_0x49e9ad : _0x49e9ad);
            _0x5e55f5 += _0x3f8f4e(0x2e8)[_0x3f8f4e(0x42a)](_0x5dbf16, ')\x20rotate(')[_0x3f8f4e(0x42a)](_0x292265, _0x3f8f4e(0x424))[_0x3f8f4e(0x42a)](_0x312e00, _0x3f8f4e(0x2f3))['concat'](_0x101b85, _0x3f8f4e(0x3b1))[_0x3f8f4e(0x42a)](_0x243e0a(_0x3f8f4e(0x2c2), _0x3f8f4e(0x334), 0.8), _0x3f8f4e(0x359));
        });
        const _0x283de4 = (_0x495f45, _0x33de52) => _0x243e0a(_0x2d0301(0x1d2)[_0x2d0301(0x42a)](_0x5dbf16, _0x2d0301(0x1d4)), _0x2d0301(0x34b), 0x3) + Array[_0x2d0301(0x160)]({ 'length': _0x33de52 }, (_0x5842e6, _0x4f2f2a) => '<path\x20transform=\x22translate('['concat'](0x42 + _0x4f2f2a % 0x3 * 0x5, '\x20')[_0x2d0301(0x42a)](_0x5dbf16 + 0xe + Math['floor'](_0x4f2f2a / 0x3) * 0x8, _0x2d0301(0x17e))[_0x2d0301(0x42a)](-0x14 + _0x4f2f2a % 0x3 * 0x14, _0x2d0301(0x494))['concat'](_0x495f45, _0x2d0301(0x4c0)))[_0x2d0301(0x432)]('');
        const _0xb8583d = _0x29ab50 => _0x243e0a(_0x2d0301(0x1d2)[_0x2d0301(0x42a)](_0x5dbf16, 'q12\x202\x2014\x2014'), '#6f8f34', 0x3) + '<path\x20d=\x22M68\x20'[_0x2d0301(0x42a)](_0x5dbf16 + 0xc, 'q')[_0x2d0301(0x42a)](_0x29ab50, '\x20')['concat'](_0x29ab50, '\x200\x20')['concat'](_0x29ab50 * 2.4, 'q')[_0x2d0301(0x42a)](-_0x29ab50, '-')[_0x2d0301(0x42a)](_0x29ab50 * 1.4, _0x2d0301(0x369))[_0x2d0301(0x42a)](_0x29ab50 * 2.4, _0x2d0301(0x3b3));
        if (_0x1440cc === _0x2d0301(0x206))
            _0x5e55f5 += _0xb8583d(0x5);
        if (_0x1440cc === _0x2d0301(0x35c))
            _0x5e55f5 += _0xb8583d(0x9);
        if (_0x1440cc === 'bloom')
            _0x5e55f5 += _0x283de4(_0x2d0301(0x336), 0x6) + _0x3e7609(0x44, _0x5dbf16 + 0x24, 0x5, 0x8, _0x2d0301(0x1f4));
        if (_0x1440cc === _0x2d0301(0x2b6))
            _0x5e55f5 += _0x283de4(_0x2d0301(0x274), 0x9);
        if (_0x1440cc === 'wilt')
            _0x5e55f5 += _0x283de4(_0x2d0301(0x313), 0x6);
        if (_0x1440cc === 'wither')
            _0x5e55f5 += _0x283de4(_0x2d0301(0x19c), 0x4);
        return _0x5e55f5;
    }
    const _0x1cb114 = (_0x2e2795, _0x38531f, _0x49c331) => _0x5d0482(0x2d8)[_0x5d0482(0x42a)](_0x2e2795, '\x22\x20cy=\x22')[_0x5d0482(0x42a)](_0x38531f, _0x5d0482(0x4cf))[_0x5d0482(0x42a)](_0x49c331, _0x5d0482(0x28e))[_0x5d0482(0x42a)](_0x2e2795 - 0x1, _0x5d0482(0x20a))[_0x5d0482(0x42a)](_0x38531f - 0x1, _0x5d0482(0x3f0));
    function _0x5bf0fe(_0x247163) {
        const _0x4a009a = _0x5d0482;
        const _0x1bc01d = {
            'wilt': 'fw',
            'wither': 'fd',
            'dead': 'fd'
        }[_0x247163] || 'fl';
        const _0x2304c4 = {
            'seedling': 0x52,
            'young': 0x42,
            'grow': 0x32,
            'tall': 0x1e
        }[_0x247163] || 0x1e;
        let _0x2e8689 = _0x243e0a(_0x4a009a(0x2ee)[_0x4a009a(0x42a)](_0x2304c4), _0x4a009a(0x4d9), 0x4);
        const _0x54adfe = [
            [
                0x60,
                0x1e
            ],
            [
                0x50,
                0x1c
            ],
            [
                0x40,
                0x18
            ],
            [
                0x32,
                0x13
            ],
            [
                0x26,
                0xd
            ]
        ]['filter'](_0x235e12 => _0x235e12[0x0] >= _0x2304c4);
        const _0x97652a = (_0x577f51, _0x1764aa, _0x3c7e79) => _0x4a009a(0x4bd)['concat'](_0x577f51, '\x20')[_0x4a009a(0x42a)](_0x1764aa, _0x4a009a(0x17e))[_0x4a009a(0x42a)](_0x3c7e79, _0x4a009a(0x431))[_0x4a009a(0x42a)](_0x1bc01d, ')\x22\x20stroke=\x22#1f4416\x22\x20stroke-width=\x220.5\x22/>');
        _0x54adfe[_0x4a009a(0x3c2)](([_0x3d0d65, _0x5757d7], _0x746501) => {
            const _0x1476e8 = _0x4a009a;
            _0x2e8689 += _0x243e0a(_0x1476e8(0x1d2)['concat'](_0x3d0d65 - 0x6, 'Q')[_0x1476e8(0x42a)](0x36 - _0x5757d7 / 0x2, '\x20')[_0x1476e8(0x42a)](_0x3d0d65 - 0x9, '\x20')[_0x1476e8(0x42a)](0x36 - _0x5757d7, '\x20')[_0x1476e8(0x42a)](_0x3d0d65, _0x1476e8(0x1d2))['concat'](_0x3d0d65 - 0x6, 'Q')[_0x1476e8(0x42a)](0x36 + _0x5757d7 / 0x2, '\x20')[_0x1476e8(0x42a)](_0x3d0d65 - 0x9, '\x20')[_0x1476e8(0x42a)](0x36 + _0x5757d7, '\x20')['concat'](_0x3d0d65), _0x1476e8(0x489), 1.6);
            if (_0x247163 === _0x1476e8(0x31d))
                return;
            [
                0.3,
                0.65,
                0x1
            ][_0x1476e8(0x3c2)](_0x449c5e => {
                const _0x3ad599 = _0x1476e8;
                if (_0x247163 === _0x3ad599(0x1ca) && _0x449c5e === 0.65)
                    return;
                _0x2e8689 += _0x97652a(0x36 - _0x5757d7 * _0x449c5e, _0x3d0d65 - 0x7 + _0x449c5e * 0x6, 0x96) + _0x97652a(0x36 + _0x5757d7 * _0x449c5e, _0x3d0d65 - 0x7 + _0x449c5e * 0x6, 0x1e) + _0x97652a(0x36 - _0x5757d7 * _0x449c5e, _0x3d0d65 - 0x8 + _0x449c5e * 0x6, 0xd7) + _0x97652a(0x36 + _0x5757d7 * _0x449c5e, _0x3d0d65 - 0x8 + _0x449c5e * 0x6, -0x23);
            });
        });
        if (_0x247163 === _0x4a009a(0x3bd))
            return _0x2e8689 + _0x97652a(0x36, _0x2304c4, -0x96) + _0x97652a(0x36, _0x2304c4, -0x1e);
        const _0x563195 = [
            [
                0x26,
                0x5a
            ],
            [
                0x46,
                0x5a
            ],
            [
                0x28,
                0x4a
            ],
            [
                0x44,
                0x4a
            ],
            [
                0x2e,
                0x3c
            ],
            [
                0x3e,
                0x3c
            ]
        ];
        const _0x72c58b = _0x59cd0b => _0x563195[_0x4a009a(0x383)](([_0x137dc7, _0x9c9a0b]) => [
            [
                -0x4,
                0x0
            ],
            [
                0x1,
                0x2
            ],
            [
                0x5,
                -0x1
            ]
        ][_0x4a009a(0x383)](([_0x322219, _0x2d4c4b]) => _0x59cd0b(_0x137dc7 + _0x322219, _0x9c9a0b + _0x2d4c4b))[_0x4a009a(0x432)](''))[_0x4a009a(0x432)]('');
        if (_0x247163 === _0x4a009a(0x206))
            _0x2e8689 += _0x72c58b((_0x4b17fb, _0x4d6390) => _0x3e7609(_0x4b17fb, _0x4d6390, 1.6, 2.6, _0x4a009a(0x37f)));
        if (_0x247163 === _0x4a009a(0x35c))
            _0x2e8689 += _0x72c58b((_0x48a574, _0x4d7c1c) => _0x3e7609(_0x48a574, _0x4d7c1c, 2.4, 3.4, _0x4a009a(0x317)));
        if (_0x247163 === _0x4a009a(0x3ce))
            _0x2e8689 += _0x72c58b((_0x752edb, _0x293784) => _0x1bd425(_0x752edb, _0x293784, '#fff', _0x4a009a(0x37b), 2.6));
        if (_0x247163 === _0x4a009a(0x2b6))
            _0x2e8689 += _0x72c58b((_0x5516a5, _0x256e99) => _0x1cb114(_0x5516a5, _0x256e99, 'url(#fred)'));
        if (_0x247163 === _0x4a009a(0x185))
            _0x2e8689 += _0x72c58b((_0x474aca, _0x2f279e) => _0x1cb114(_0x474aca, _0x2f279e, _0x4a009a(0x13d)));
        if (_0x247163 === _0x4a009a(0x1ca) || _0x247163 === _0x4a009a(0x31d))
            _0x2e8689 += [
                [
                    0x24,
                    0x6c
                ],
                [
                    0x2c,
                    0x6a
                ],
                [
                    0x46,
                    0x6c
                ]
            ][_0x4a009a(0x383)](_0x3171c0 => _0x1cb114(_0x3171c0[0x0], _0x3171c0[0x1], _0x4a009a(0x212)))[_0x4a009a(0x432)]('');
        return _0x2e8689;
    }
    function _0x5d1619(_0x2cac93) {
        const _0x522f68 = _0x5d0482;
        if (_0x2cac93 === _0x522f68(0x3bd))
            return _0x243e0a(_0x522f68(0x331), _0x522f68(0x3f4), 0x3) + _0x2420e1(0x36, 0x5a, -0.6, '#5aad3a', 0xf) + _0x2420e1(0x37, 0x54, 0.6, '#6cc04a', -0x1e);
        const _0x5bc0a0 = _0x522f68(0x4bb);
        const _0x160760 = _0x243e0a(_0x522f68(0x4d1), _0x522f68(0x3f4), 3.5);
        if (_0x2cac93 === 'young')
            return _0x243e0a(_0x522f68(0x2a1), _0x522f68(0x3f4), 3.5) + [
                [
                    0x28,
                    0x4c
                ],
                [
                    0x44,
                    0x42
                ],
                [
                    0x36,
                    0x40
                ]
            ][_0x522f68(0x383)](([_0x4425b0, _0x704260]) => _0x296742(_0x4425b0, _0x704260, 0x9, 'fl', 0x8))['join']('');
        if (_0x2cac93 === _0x522f68(0x31d))
            return _0x5bc0a0 + _0x160760;
        const _0x12aef7 = [
            [
                0x20,
                0x38,
                0x11
            ],
            [
                0x4e,
                0x36,
                0x11
            ],
            [
                0x36,
                0x24,
                0x16
            ],
            [
                0x38,
                0x3a,
                0x13
            ],
            [
                0x26,
                0x26,
                0xe
            ],
            [
                0x4a,
                0x24,
                0xe
            ]
        ];
        const _0x12a147 = (_0x2349bc, _0x194f25, _0x3fb91d) => _0x12aef7[_0x522f68(0x383)](([_0x4a5762, _0x70cc1e, _0x52eed3], _0x42497e) => Array[_0x522f68(0x160)]({ 'length': _0x3fb91d }, (_0x447de6, _0x13cdf2) => {
            const _0x2a85da = _0x522f68;
            const _0x1446ba = _0x52eed3 * Math[_0x2a85da(0x499)]((_0x13cdf2 + 0.5) / _0x3fb91d), _0x2aac1a = _0x13cdf2 * 2.39996 + _0x42497e;
            return _0x1bd425(+(_0x4a5762 + _0x1446ba * Math['cos'](_0x2aac1a))[_0x2a85da(0x419)](0x1), +(_0x70cc1e + _0x1446ba * Math[_0x2a85da(0x141)](_0x2aac1a) * 0.85)[_0x2a85da(0x419)](0x1), _0x194f25[(_0x13cdf2 + _0x42497e) % _0x194f25[_0x2a85da(0x3df)]], _0x2a85da(0x263), _0x2349bc);
        })[_0x522f68(0x432)](''))[_0x522f68(0x432)]('');
        const _0x36e208 = _0x339d60 => _0x12aef7['map'](_0x69d801 => '<circle\x20cx=\x22'[_0x522f68(0x42a)](_0x69d801[0x0], _0x522f68(0x20a))[_0x522f68(0x42a)](_0x69d801[0x1], _0x522f68(0x408))[_0x522f68(0x42a)](_0x69d801[0x2] * 0.85, _0x522f68(0x442))[_0x522f68(0x42a)](_0x339d60, '\x22/>'))[_0x522f68(0x432)]('');
        const _0x11c8a2 = (_0x4435ae, _0x191639) => _0x12aef7[_0x522f68(0x383)](_0x109081 => _0x296742(_0x109081[0x0], _0x109081[0x1], _0x109081[0x2], _0x4435ae, _0x191639))[_0x522f68(0x432)]('');
        const _0x22457d = {
            'grow': 0.65,
            'tall': 0.9
        }[_0x2cac93] || 0x1;
        const _0x557bb5 = {
            'grow': _0x36e208(_0x522f68(0x2d5)) + _0x11c8a2('fl', 0xe),
            'tall': _0x36e208(_0x522f68(0x2d5)) + _0x11c8a2('fl', 0x12),
            'bud': _0x36e208('#4a7a30') + _0x11c8a2('fl', 0x9) + _0x12a147(1.4, ['#e8608f'], 0x6),
            'budbig': _0x36e208(_0x522f68(0x1b8)) + _0x12a147(2.2, [
                _0x522f68(0x3d1),
                _0x522f68(0x43d)
            ], 0x8),
            'bloom': _0x36e208(_0x522f68(0x1f7)) + _0x12a147(0x3, [
                _0x522f68(0x1a7),
                _0x522f68(0x40a)
            ], 0x9),
            'ripe': _0x36e208(_0x522f68(0x357)) + _0x12a147(3.8, [
                _0x522f68(0x3c7),
                _0x522f68(0x2ed),
                _0x522f68(0x357)
            ], 0xb),
            'wilt': _0x36e208('#c9a3a0') + _0x12a147(2.6, [
                _0x522f68(0x1fd),
                _0x522f68(0x27a)
            ], 0x6),
            'wither': _0x11c8a2('fd', 0x7) + _0x12a147(1.8, [_0x522f68(0x187)], 0x3)
        }[_0x2cac93] || '';
        const _0xa00953 = [
            _0x522f68(0x2b6),
            _0x522f68(0x185),
            _0x522f68(0x1ca)
        ][_0x522f68(0x4d8)](_0x2cac93) ? [
            [
                0x1a,
                0x6c
            ],
            [
                0x24,
                0x6f
            ],
            [
                0x46,
                0x6e
            ],
            [
                0x54,
                0x6b
            ],
            [
                0x3e,
                0x70
            ]
        ][_0x522f68(0x383)](_0x44d0a5 => _0x3e7609(_0x44d0a5[0x0], _0x44d0a5[0x1], 0x3, 1.6, _0x2cac93 === 'ripe' ? '#ffb7d0' : '#b8907a'))['join']('') : '';
        return _0x5bc0a0 + '<g\x20transform=\x22translate(54\x2072)\x20scale('[_0x522f68(0x42a)](_0x22457d, _0x522f68(0x138))[_0x522f68(0x42a)](_0x160760)['concat'](_0x557bb5, _0x522f68(0x359))[_0x522f68(0x42a)](_0xa00953);
    }
    function _0x1df1be(_0x10241c, _0x3b210a) {
        const _0x4ce7d1 = _0x5d0482;
        const _0x2d5155 = (_0x29c7b4, _0x466765) => _0x10241c === _0x4ce7d1(0x1ba) ? _0x3e7609(_0x29c7b4, _0x466765, 0x9, 0x13, '#f2b50c') + [
            -0x9,
            -0x3,
            0x3,
            0x9
        ][_0x4ce7d1(0x383)](_0x511a96 => _0x243e0a('M'[_0x4ce7d1(0x42a)](_0x29c7b4 - 0x6, '\x20')['concat'](_0x466765 + _0x511a96, 'H')[_0x4ce7d1(0x42a)](_0x29c7b4 + 0x6), _0x4ce7d1(0x2f7), 0x2))[_0x4ce7d1(0x432)]('') + _0x4ce7d1(0x230)[_0x4ce7d1(0x42a)](_0x29c7b4, '\x20')[_0x4ce7d1(0x42a)](_0x466765 + 0x16, _0x4ce7d1(0x36c)) : _0x10241c === _0x4ce7d1(0x3a3) ? _0x4ed9f8(_0x29c7b4, _0x466765, 0xc) : _0x10241c === _0x4ce7d1(0x4a1) ? [
            -0x18,
            -0x8,
            0x8,
            0x18
        ]['map'](_0x45e665 => _0x4ce7d1(0x4bd)[_0x4ce7d1(0x42a)](_0x29c7b4, '\x20')[_0x4ce7d1(0x42a)](_0x466765 - 0xe, _0x4ce7d1(0x17e))['concat'](_0x45e665, ')\x22\x20d=\x22M0\x200Q12\x2014\x202\x2032Q2\x2016-5\x207Z\x22\x20fill=\x22#ffd21f\x22\x20stroke=\x22#8a7410\x22\x20stroke-width=\x221\x22/>'))[_0x4ce7d1(0x432)]('') : _0x10241c === _0x4ce7d1(0x3b0) ? [
            [
                -0x8,
                0x6
            ],
            [
                0x0,
                0x0
            ],
            [
                0x8,
                0x6
            ],
            [
                -0x4,
                0xc
            ],
            [
                0x5,
                0xd
            ],
            [
                0x0,
                -0x9
            ]
        ][_0x4ce7d1(0x383)](_0x116547 => _0x1cb114(_0x29c7b4 + _0x116547[0x0], _0x466765 + _0x116547[0x1] + 0x4, _0x4ce7d1(0x388)) + _0x1cb114(_0x29c7b4 + _0x116547[0x0] + 0x3, _0x466765 + _0x116547[0x1] + 0x8, _0x4ce7d1(0x388)))[_0x4ce7d1(0x432)]('') : _0x10241c === _0x4ce7d1(0x4b2) ? [
            [
                -0x9,
                0x6
            ],
            [
                0x0,
                -0x6
            ],
            [
                0x9,
                0x5
            ],
            [
                -0x2,
                0xa
            ],
            [
                0x6,
                0x10
            ]
        ]['map'](_0x7cce6d => _0x1bd425(_0x29c7b4 + _0x7cce6d[0x0], _0x466765 + _0x7cce6d[0x1], '#ffc1d8', _0x4ce7d1(0x263), 0x6))[_0x4ce7d1(0x432)]('') : _0x10241c === _0x4ce7d1(0x17f) ? _0x508a5a(_0x29c7b4, _0x466765, 0xd) : _0x10241c === 'tomato' ? _0x2458b2(_0x29c7b4, _0x466765, 0xd) : _0x10241c === 'rice' ? [
            -0xd,
            -0x7,
            0x7,
            0xd
        ][_0x4ce7d1(0x383)](_0x56f9ab => _0x243e0a('M'[_0x4ce7d1(0x42a)](_0x29c7b4, _0x4ce7d1(0x32a))[_0x4ce7d1(0x42a)](_0x29c7b4 + _0x56f9ab * 0.3, '\x20')[_0x4ce7d1(0x42a)](_0x466765 - 0x12, '\x20')['concat'](_0x29c7b4 + _0x56f9ab, '\x20')[_0x4ce7d1(0x42a)](_0x466765 - 0x2), _0x4ce7d1(0x3fa), 1.6) + [
            0x0,
            0x1,
            0x2,
            0x3,
            0x4
        ][_0x4ce7d1(0x383)](_0x19845e => _0x3e7609(_0x29c7b4 + _0x56f9ab + (_0x19845e % 0x2 ? 0x2 : -0x2), _0x466765 - 0x4 + _0x19845e * 0x4, 2.2, 0x4, _0x4ce7d1(0x163), _0x19845e % 0x2 ? -0x12 : 0x12))[_0x4ce7d1(0x432)](''))[_0x4ce7d1(0x432)]('') : _0x48e569(_0x29c7b4, _0x466765, 0.65);
        let _0x51c5ed = _0x3b210a === _0x4ce7d1(0x2b3) ? _0x2d5155(0x20, 0x4c) + _0x2d5155(0x4c, 0x4c) + _0x2d5155(0x36, 0x40) : _0x2d5155(0x36, 0x48);
        _0x51c5ed += _0x4ce7d1(0x48d);
        if (_0x3b210a === _0x4ce7d1(0x2b3))
            _0x51c5ed += [
                [
                    0x10,
                    0x28
                ],
                [
                    0x5c,
                    0x22
                ],
                [
                    0x3a,
                    0x16
                ]
            ][_0x4ce7d1(0x383)](_0x37710c => '<path\x20class=\x22farm-spark\x22\x20d=\x22M'[_0x4ce7d1(0x42a)](_0x37710c[0x0], '\x20')[_0x4ce7d1(0x42a)](_0x37710c[0x1] - 0x7, _0x4ce7d1(0x225)))[_0x4ce7d1(0x432)]('');
        return _0x51c5ed;
    }
    function _0x6e1ca3(_0x4d1556, _0x475a7e) {
        const _0x250909 = _0x5d0482;
        if (_0x475a7e === _0x250909(0x2b3) || _0x475a7e === 'harvestLate')
            return _0x1df1be(_0x4d1556, _0x475a7e);
        const _0x549c46 = {
            'rice': '#d9a93e',
            'tomato': _0x250909(0x316),
            'apple': _0x250909(0x3cc),
            'corn': _0x250909(0x3bc),
            'strawberry': _0x250909(0x299),
            'banana': _0x250909(0x458),
            'coffee': _0x250909(0x172),
            'sakura': _0x250909(0x340)
        }[_0x4d1556] || _0x250909(0x458);
        if (_0x475a7e === _0x250909(0x155))
            return _0x45cc58() + _0x3e7609(0x36, 0x64, 0x8, 0x6, _0x549c46) + _0x3e7609(0x33, 0x62, 2.5, 0x2, _0x250909(0x1dc));
        if (_0x475a7e === _0x250909(0x4c8))
            return _0x45cc58() + _0x3e7609(0x36, 0x65, 0x9, 0x6, _0x549c46) + _0x243e0a('M54\x2099Q52\x2088\x2061\x2086', _0x250909(0x16f), 0x4);
        if (_0x475a7e === _0x250909(0x21e) && _0x4d1556 === _0x250909(0x1ef))
            return _0x45cc58() + [
                _0x250909(0x261),
                _0x250909(0x2ac),
                _0x250909(0x37c)
            ][_0x250909(0x383)](_0x5982fe => _0x243e0a(_0x5982fe, _0x250909(0x475), 0x3))[_0x250909(0x432)]('');
        if (_0x475a7e === _0x250909(0x21e))
            return _0x45cc58() + _0x243e0a(_0x250909(0x4a7), _0x250909(0x3c3), 4.5) + _0x2420e1(0x36, 0x5b, -0.65, _0x250909(0x272), 0xa) + _0x2420e1(0x36, 0x5b, 0.65, _0x250909(0x475), -0xa);
        if (_0x475a7e === _0x250909(0x48f)) {
            const _0xbad7bf = _0x4d1556 === _0x250909(0x17f) ? _0x250909(0x34d) : _0x4d1556 === 'rice' ? [
                0x28,
                0x30,
                0x38,
                0x40
            ][_0x250909(0x383)](_0x2aa37f => _0x243e0a('M'[_0x250909(0x42a)](_0x2aa37f, _0x250909(0x3e0)), _0x250909(0x2bb), 0x4))[_0x250909(0x432)]('') : _0x243e0a(_0x250909(0x427), '#6b5636', 4.5) + _0x250909(0x3ba);
            return _0x45cc58() + _0xbad7bf + _0x2420e1(0x24, 0x6b, 0.6, _0x250909(0x305)) + _0x2420e1(0x50, 0x6c, -0.5, _0x250909(0x2c5));
        }
        const _0x4095ab = {
            'rice': _0x1c00cc,
            'tomato': _0x4e9161,
            'apple': _0x4ac818,
            'corn': _0x5731ca,
            'strawberry': _0x554670,
            'banana': _0x4561f1,
            'coffee': _0x5bf0fe,
            'sakura': _0x5d1619
        }[_0x4d1556] || _0x583030;
        return _0x45cc58() + _0x4095ab(_0x475a7e);
    }
    function _0x236365(_0x47862b, _0x223df4, _0x13d6fe) {
        const _0x592571 = _0x5d0482;
        return _0x592571(0x413)['concat'](_0x47862b, _0x592571(0x3a1))[_0x592571(0x42a)](_0x223df4, _0x592571(0x13c))[_0x592571(0x42a)](_0x13d6fe, _0x592571(0x359));
    }
    const _0x27530 = (_0x59e613, _0x1bbab9) => _0x5d0482(0x413)[_0x5d0482(0x42a)](_0x59e613 * 0x2, _0x5d0482(0x1eb))[_0x5d0482(0x42a)](_0x1bbab9, _0x5d0482(0x359));
    function _0x16f4ed(_0x39ace6, _0x3b622a) {
        const _0x54e107 = _0x5d0482;
        const _0x3ebc2a = _0x39ace6 || '';
        const _0x31556f = 0x80;
        const _0x235071 = _0x5767d7 => '<path\x20d=\x22'[_0x54e107(0x42a)](_0x5767d7, '\x22\x20stroke=\x22#f1c29b\x22\x20stroke-width=\x222\x22\x20fill=\x22none\x22\x20stroke-linecap=\x22round\x22/>');
        if (_0x3ebc2a[_0x54e107(0x4d8)](_0x54e107(0x260))) {
            return _0x27530(0x87, _0x236365(_0x31556f, '#4a78c2', _0x54e107(0x215)[_0x54e107(0x42a)](_0x235071(_0x54e107(0x449)), _0x54e107(0x354))) + [
                0x0,
                0x1,
                0x2
            ][_0x54e107(0x383)](_0x14796d => _0x54e107(0x396)[_0x54e107(0x42a)](_0x14796d * 0.3, _0x54e107(0x3db))[_0x54e107(0x42a)](_0x31556f + 0xc + _0x14796d * 0x3, _0x54e107(0x1c0)))[_0x54e107(0x432)](''));
        }
        if (_0x3ebc2a[_0x54e107(0x4d8)](_0x54e107(0x415))) {
            const _0x1b1107 = _0x31556f > 0x3c ? _0x31556f - 0x24 : _0x31556f + 0x24;
            return _0x27530(0x75, _0x236365(_0x31556f, _0x54e107(0x314), ''[_0x54e107(0x42a)](_0x235071(_0x54e107(0x1b1)), _0x54e107(0x2ea))) + [
                0x0,
                0x1,
                0x2
            ][_0x54e107(0x383)](_0x7b2521 => _0x54e107(0x301)[_0x54e107(0x42a)](_0x7b2521 * 0.25, _0x54e107(0x3db))['concat'](_0x31556f + 0x14 + _0x7b2521 * 0x2, _0x54e107(0x20a))[_0x54e107(0x42a)](0x20 + _0x7b2521, _0x54e107(0x25e)))[_0x54e107(0x432)]('') + _0x236365(_0x1b1107, _0x54e107(0x22c), ''[_0x54e107(0x42a)](_0x235071(_0x54e107(0x1ae)), _0x54e107(0x44b))) + [
                0x0,
                0x1,
                0x2,
                0x3
            ][_0x54e107(0x383)](_0x1897a5 => '<circle\x20class=\x22farm-drop\x22\x20style=\x22animation-delay:-'['concat'](_0x1897a5 * 0.2, _0x54e107(0x3db))[_0x54e107(0x42a)](_0x1b1107 + 0x9 + _0x1897a5 * 0x2, '\x22\x20cy=\x22')['concat'](0x1f + _0x1897a5 % 0x2 * 0x2, _0x54e107(0x4ce)))[_0x54e107(0x432)](''));
        }
        if (_0x3ebc2a[_0x54e107(0x4d8)]('quality\x20control')) {
            const _0x4debec = _0x264d8b => '<path\x20d=\x22M'[_0x54e107(0x42a)](_0x264d8b, _0x54e107(0x18c));
            return _0x27530(0x71, _0x54e107(0x216) + _0x4debec(0x60) + _0x4debec(0x68) + _0x236365(0x52, _0x54e107(0x400), _0x54e107(0x215)[_0x54e107(0x42a)](_0x235071(_0x54e107(0x1ae)), _0x54e107(0x284))));
        }
        if (_0x3ebc2a[_0x54e107(0x4d8)]('pending')) {
            return _0x27530(_0x31556f, _0x236365(_0x31556f, '#8993a4', '')) + _0x54e107(0x4b7)[_0x54e107(0x42a)](_0x31556f - 0x11, _0x54e107(0x279));
        }
        return '';
    }
    function _0x1439fe(_0x233e6f, _0x12683d) {
        const _0x1a5cf6 = _0x5d0482;
        const _0x4a3def = _0x12683d === _0x1a5cf6(0x2b3);
        const _0x5ef0f4 = (_0x49a6aa, _0x51dc9c, _0x4f18d7) => '<g\x20class=\x22farm-cheer\x22\x20style=\x22animation-delay:-'['concat'](_0x4f18d7, _0x1a5cf6(0x44a))[_0x1a5cf6(0x42a)](_0x236365(_0x49a6aa, _0x51dc9c, _0x1a5cf6(0x21a)), '</g>');
        const _0x1f5e25 = _0x53e904 => _0x1a5cf6(0x413)[_0x1a5cf6(0x42a)](_0x53e904, _0x1a5cf6(0x422))[_0x1a5cf6(0x42a)](_0x1df1be(_0x233e6f, _0x4a3def ? 'harvest' : 'harvestLate'), _0x1a5cf6(0x359));
        const _0x45722f = _0x4a3def ? _0x1f5e25(0x69) + _0x1f5e25(0x75) + _0x1f5e25(0x81) : _0x1f5e25(0x75);
        const _0x337221 = _0x1a5cf6(0x1ab)[_0x1a5cf6(0x42a)](_0x45722f, _0x1a5cf6(0x1fa));
        return _0x337221 + _0x5ef0f4(0x8f, '#7b5ac2', 0x0) + (_0x4a3def ? _0x5ef0f4(0x4a, _0x1a5cf6(0x22c), 0.3) : '');
    }
    function _0x306556(_0x4fe1e0, _0x36cf2f, _0x3df06a, _0x571c44, _0x38192b) {
        const _0x3c5950 = _0x5d0482;
        const _0x4bc330 = parseInt(_0x435f80(new Date())[_0x3c5950(0x1d5)], 0xa);
        const _0x378e57 = _0x4bc330 >= 0x12 || _0x4bc330 < 0x6, _0x35bc3c = _0x4bc330 >= 0x10 && _0x4bc330 < 0x12;
        const _0x2dc454 = _0x378e57 ? _0x3c5950(0x417) : _0x35bc3c ? '#ffd9b0' : _0x3c5950(0x22e);
        const _0x43720d = _0x378e57 ? '<circle\x20cx=\x22141\x22\x20cy=\x228\x22\x20r=\x224\x22\x20fill=\x22#f4f1d0\x22/><circle\x20cx=\x22139\x22\x20cy=\x227\x22\x20r=\x223.5\x22\x20fill=\x22'[_0x3c5950(0x42a)](_0x2dc454, _0x3c5950(0x41f)) + [
            [
                0xe,
                0x6
            ],
            [
                0x34,
                0xb
            ],
            [
                0x58,
                0x5
            ],
            [
                0x74,
                0xa
            ]
        ][_0x3c5950(0x383)]((_0x4b3ab3, _0x1a7543) => '<circle\x20class=\x22farm-spark\x22\x20style=\x22animation-delay:-'[_0x3c5950(0x42a)](_0x1a7543 * 0.3, _0x3c5950(0x3db))[_0x3c5950(0x42a)](_0x4b3ab3[0x0], _0x3c5950(0x20a))[_0x3c5950(0x42a)](_0x4b3ab3[0x1], _0x3c5950(0x31e)))[_0x3c5950(0x432)]('') : '<circle\x20cx=\x22141\x22\x20cy=\x228\x22\x20r=\x224\x22\x20fill=\x22'['concat'](_0x35bc3c ? _0x3c5950(0x2bd) : _0x3c5950(0x29d), _0x3c5950(0x390));
        const _0x5bd41d = _0x36cf2f === _0x3c5950(0x2b3) || _0x36cf2f === _0x3c5950(0x380);
        const _0x28134c = _0x40d147['motion'] === 'lively';
        const _0x37aad0 = _0x5bd41d ? [
            0x12,
            0x34,
            0x56
        ] : [
            0xe,
            0x28,
            0x42,
            0x5c
        ];
        const _0x32751e = () => _0x36cf2f || _0x3c5950(0x155);
        const _0x3fcf84 = _0x37aad0[_0x3c5950(0x383)]((_0x31a52d, _0x1eaf61) => {
            const _0x94bb7 = _0x3c5950;
            const _0x3ff421 = _0x32751e(_0x1eaf61);
            if (!_0x3ff421)
                return '<ellipse\x20cx=\x22'[_0x94bb7(0x42a)](_0x31a52d, '\x22\x20cy=\x2243\x22\x20rx=\x223\x22\x20ry=\x221\x22\x20fill=\x22#5c7f30\x22/>');
            const _0x4e8644 = [
                _0x94bb7(0x155),
                'crack'
            ][_0x94bb7(0x4d8)](_0x3ff421) ? 1.6 : [
                _0x94bb7(0x185),
                _0x94bb7(0x1ca),
                'dead',
                _0x94bb7(0x48f)
            ][_0x94bb7(0x4d8)](_0x3ff421) ? 1.2 : _0x4fe1e0 === 'rice' && !_0x5bd41d ? 1.05 : 0x1;
            const _0x4a46f3 = 0.75 * (_0x5bd41d ? 0.6 : 0.45) * _0x4e8644 * (_0x1eaf61 % 0x2 ? 0.93 : 0x1);
            const _0x5e16d4 = _0x3ff421 !== _0x94bb7(0x155) && _0x1aa570[_0x94bb7(0x4d8)](_0x3ff421) ? 'farm-sway' : '';
            const _0x11ff9a = _0x28134c && ![
                'seed',
                _0x94bb7(0x4c8),
                'gone'
            ]['includes'](_0x3ff421) && !_0x5bd41d;
            return '<g\x20class=\x22farm-plant\x22\x20data-x=\x22'['concat'](_0x31a52d, _0x94bb7(0x14d))['concat'](_0x31a52d, _0x94bb7(0x197))[_0x94bb7(0x42a)](_0x31a52d, '\x2043)\x20scale(')[_0x94bb7(0x42a)](_0x4a46f3, _0x94bb7(0x27e))[_0x94bb7(0x42a)](_0x11ff9a ? 'farm-wind' : '', _0x94bb7(0x325))[_0x94bb7(0x42a)](_0x1eaf61 * 0.25, _0x94bb7(0x329))[_0x94bb7(0x42a)](_0x5e16d4, _0x94bb7(0x15c))[_0x94bb7(0x42a)](_0x1eaf61 * 0.6, _0x94bb7(0x44a))[_0x94bb7(0x42a)](_0x6e1ca3(_0x4fe1e0, _0x3ff421), '</g></g></g></g>');
        })['join']('');
        const _0x224f09 = [
            0x4,
            0x18,
            0x2d,
            0x42,
            0x58,
            0x6e,
            0x83,
            0x96
        ]['map'](_0x3bc4e7 => '<path\x20transform=\x22translate('['concat'](_0x3bc4e7, _0x3c5950(0x40d)))[_0x3c5950(0x432)]('');
        let _0x289814 = '';
        if ([
                'wilt',
                _0x3c5950(0x1ca),
                _0x3c5950(0x31d),
                'gone'
            ][_0x3c5950(0x4d8)](_0x36cf2f)) {
            _0x289814 = [
                0x20,
                0x58,
                0x82
            ][_0x3c5950(0x383)]((_0x2dc68d, _0x455880) => _0x3c5950(0x3e3)[_0x3c5950(0x42a)](_0x455880 * 1.1, 's\x22\x20cx=\x22')[_0x3c5950(0x42a)](_0x2dc68d, _0x3c5950(0x2d6)))[_0x3c5950(0x432)]('');
        }
        if (_0x36cf2f === _0x3c5950(0x2b6) || _0x36cf2f === 'harvest') {
            _0x289814 += [
                [
                    0x16,
                    0x9
                ],
                [
                    0x42,
                    0x5
                ],
                [
                    0x6c,
                    0xc
                ]
            ][_0x3c5950(0x383)]((_0x5ebddb, _0x3a05e4) => '<path\x20class=\x22farm-spark\x22\x20style=\x22animation-delay:-'['concat'](_0x3a05e4 * 0.4, _0x3c5950(0x204))['concat'](_0x5ebddb[0x0], '\x20')['concat'](_0x5ebddb[0x1] - 0x3, _0x3c5950(0x29e)))[_0x3c5950(0x432)]('');
        }
        if (_0x28134c && !_0x378e57) {
            _0x289814 += [
                [
                    0x0,
                    0x9
                ],
                [
                    -0x9,
                    0xd
                ]
            ][_0x3c5950(0x383)]((_0x60ace, _0x12ae26) => _0x3c5950(0x35d)[_0x3c5950(0x42a)](_0x12ae26 * 0.3, _0x3c5950(0x186))['concat'](_0x60ace[0x0] - 0x4, '\x20')[_0x3c5950(0x42a)](_0x60ace[0x1] - 0x2, 'q2-1\x204\x202q2-3\x204-2\x22\x20stroke=\x22#3b3f5c\x22\x20stroke-width=\x220.9\x22\x20fill=\x22none\x22\x20stroke-linecap=\x22round\x22/></g>'))['join']('');
        }
        const _0x1607c2 = _0x38192b || '';
        const _0x4db85f = !_0x28134c ? '' : _0x1607c2['includes'](_0x3c5950(0x260)) || _0x1607c2[_0x3c5950(0x4d8)]('in\x20progress') ? _0x3c5950(0x28c) : _0x1607c2[_0x3c5950(0x4d8)](_0x3c5950(0x25d)) ? 'farm-drive' : '';
        return '<svg\x20viewBox=\x220\x200\x20154\x2046\x22\x20width=\x22100%\x22\x20style=\x22display:block\x22>'[_0x3c5950(0x42a)](_0x1d9e5d(), _0x3c5950(0x3fb))['concat'](_0x2dc454, _0x3c5950(0x41f))[_0x3c5950(0x42a)](_0x43720d, '<path\x20d=\x22M0\x2040Q40\x2036\x2080\x2040T154\x2039V46H0Z\x22\x20fill=\x22#8fbf4d\x22/>')[_0x3c5950(0x42a)](_0x3fcf84)[_0x3c5950(0x42a)](_0x224f09)['concat'](_0x289814, _0x3c5950(0x232))[_0x3c5950(0x42a)](_0x4db85f, '\x22>')[_0x3c5950(0x42a)](_0x5bd41d ? _0x1439fe(_0x4fe1e0, _0x36cf2f) : _0x16f4ed(_0x38192b, _0x3df06a), _0x3c5950(0x387));
    }
    const _0x1be3a3 = {
        'seed': 'Mới\x20gieo',
        'crack': _0x5d0482(0x457),
        'sprout': 'Nảy\x20mầm',
        'seedling': _0x5d0482(0x4cd),
        'young': 'Ra\x20thêm\x20lá',
        'tall': _0x5d0482(0x3f8),
        'budbig': _0x5d0482(0x348),
        'grow': 'Đang\x20lớn',
        'bud': _0x5d0482(0x33a),
        'bloom': _0x5d0482(0x28b),
        'ripe': _0x5d0482(0x20e),
        'wilt': _0x5d0482(0x282),
        'wither': _0x5d0482(0x26c),
        'dead': _0x5d0482(0x40b),
        'gone': 'Quá\x20deadline\x20hơn\x201\x20ngày,\x20tàn',
        'harvest': _0x5d0482(0x386),
        'harvestLate': _0x5d0482(0x157)
    };
    const _0x287c68 = [
        0xe,
        0x28,
        0x42,
        0x5c
    ];
    let _0x2cfc07 = null, _0x53cc2d = {
            'issue': '',
            'crop': _0x5d0482(0x341),
            'stage': null,
            'nextBug': 0x0,
            'busy': 0x0
        };
    function _0x2492fa(_0x703257) {
        const _0x403f3e = _0x5d0482;
        const _0x971fbf = new Date()[_0x403f3e(0x2b5)]();
        let _0x3951ec = {
            'date': _0x971fbf,
            'water': 0x0,
            'bug': 0x0
        };
        try {
            const _0x3cea9c = JSON[_0x403f3e(0x211)](localStorage[_0x403f3e(0x41c)](_0x403f3e(0x23f)));
            if (_0x3cea9c && _0x3cea9c[_0x403f3e(0x465)] === _0x971fbf)
                _0x3951ec = _0x3cea9c;
        } catch (_0x18855c) {
        }
        if (_0x703257) {
            _0x3951ec[_0x703257]++;
            try {
                localStorage['setItem']('mr_farm_fun', JSON['stringify'](_0x3951ec));
            } catch (_0x3a09c4) {
            }
        }
        return _0x3951ec;
    }
    function _0x27bddc(_0x5ccd6e, _0x486430) {
        const _0x2df1b3 = _0x5d0482;
        if (!_0x2cfc07)
            return null;
        const _0x39e4cb = document[_0x2df1b3(0x1f2)](_0x2df1b3(0x1bb), 'g');
        _0x39e4cb['innerHTML'] = _0x5ccd6e;
        _0x2cfc07['querySelector'](_0x2df1b3(0x385))['appendChild'](_0x39e4cb);
        if (_0x486430)
            setTimeout(() => _0x39e4cb['remove'](), _0x486430);
        return _0x39e4cb;
    }
    const _0x2d2563 = (_0x3d520b, _0x595351, _0x7acaf9) => _0x5d0482(0x32f)['concat'](_0x7acaf9, _0x5d0482(0x204))[_0x5d0482(0x42a)](_0x3d520b, '\x20')[_0x5d0482(0x42a)](_0x595351, _0x5d0482(0x3a7));
    const _0x3400e3 = (_0xfe85d0, _0x3f44b6, _0x3d1d59) => _0x5d0482(0x31c)[_0x5d0482(0x42a)](_0xfe85d0, _0x5d0482(0x2a7))['concat'](_0x3f44b6, '\x22\x20font-size=\x227\x22\x20font-weight=\x22800\x22\x20fill=\x22#5c3b1e\x22\x20text-anchor=\x22middle\x22>')[_0x5d0482(0x42a)](_0x3d1d59, '</text>');
    function _0xb47594(_0x3a4edb) {
        const _0x280a6a = _0x5d0482;
        if (Date[_0x280a6a(0x309)]() < _0x53cc2d[_0x280a6a(0x25a)])
            return;
        _0x53cc2d['busy'] = Date[_0x280a6a(0x309)]() + 0xc80;
        let _0x8b5288 = '';
        for (let _0x416e86 = 0x0; _0x416e86 < 0xe; _0x416e86++)
            _0x8b5288 += _0x280a6a(0x342)[_0x280a6a(0x42a)](_0x416e86 % 0x7 * 0.12, _0x280a6a(0x3db))['concat'](-0xe + _0x416e86 * 2.2, _0x280a6a(0x2fb));
        _0x27bddc('<g\x20class=\x22farm-fx\x20fx-cloud\x22><g\x20fill=\x22#8fa9c4\x22><ellipse\x20cx=\x220\x22\x20cy=\x229\x22\x20rx=\x2215\x22\x20ry=\x224.5\x22/><ellipse\x20cx=\x22-5\x22\x20cy=\x226\x22\x20rx=\x227\x22\x20ry=\x224.5\x22/><ellipse\x20cx=\x225\x22\x20cy=\x226.5\x22\x20rx=\x226\x22\x20ry=\x224\x22/></g>'[_0x280a6a(0x42a)](_0x8b5288, _0x280a6a(0x359)), 0xbb8);
        setTimeout(() => {
            const _0x46b82f = _0x280a6a;
            _0x3a4edb[_0x46b82f(0x27b)]('.farm-plant')['forEach'](_0x25c5a8 => _0x5bfd80(_0x25c5a8, _0x46b82f(0x443)));
            _0x27bddc(_0x287c68[_0x46b82f(0x383)]((_0x4cd971, _0x3a84ef) => _0x2d2563(_0x4cd971, 0x14, _0x3a84ef * 0.15))[_0x46b82f(0x432)]('') + _0x3400e3(0x4d, 0xe, _0x46b82f(0x39b)[_0x46b82f(0x42a)](_0x2492fa(_0x46b82f(0x1be))[_0x46b82f(0x1be)])), 0x7d0);
        }, 0x7d0);
    }
    function _0x5bfd80(_0x48f2d5, _0xab6970) {
        const _0x165043 = _0x5d0482;
        _0x48f2d5['classList'][_0x165043(0x2fe)](_0xab6970);
        _0x48f2d5[_0x165043(0x243)]();
        _0x48f2d5['classList'][_0x165043(0x441)](_0xab6970);
        setTimeout(() => _0x48f2d5['classList'][_0x165043(0x2fe)](_0xab6970), 0x384);
    }
    function _0x29a2de(_0x2460a6) {
        const _0x2527dd = _0x5d0482;
        _0x5bfd80(_0x2460a6, 'farm-shake');
        const _0x52a6ae = Number(_0x2460a6['dataset']['x']);
        const _0x51e2c8 = [
            'wilt',
            _0x2527dd(0x1ca),
            _0x2527dd(0x31d),
            _0x2527dd(0x48f)
        ]['includes'](_0x53cc2d[_0x2527dd(0x41e)]);
        const _0x62f186 = _0x51e2c8 ? _0x2527dd(0x49e) : {
            'apple': _0x2527dd(0x455),
            'tomato': _0x2527dd(0x455),
            'strawberry': _0x2527dd(0x455),
            'corn': _0x2527dd(0x476),
            'rice': _0x2527dd(0x163),
            'sunflower': _0x2527dd(0x2a0),
            'banana': _0x2527dd(0x274),
            'coffee': _0x2527dd(0x171),
            'sakura': _0x2527dd(0x40a)
        }[_0x53cc2d[_0x2527dd(0x19e)]] || _0x2527dd(0x272);
        const _0x2e7102 = !_0x51e2c8 && [
            _0x2527dd(0x17f),
            _0x2527dd(0x371),
            _0x2527dd(0x3a3),
            _0x2527dd(0x3b0)
        ]['includes'](_0x53cc2d[_0x2527dd(0x19e)]);
        _0x27bddc([
            -0x9,
            -0x2,
            0x5,
            0xa
        ][_0x2527dd(0x383)]((_0xb56c2a, _0x23910a) => _0x2527dd(0x47f)['concat'](_0x23910a * 0.08, _0x2527dd(0x3db))[_0x2527dd(0x42a)](_0x52a6ae + _0xb56c2a, '\x22\x20cy=\x22')[_0x2527dd(0x42a)](0x12 + _0x23910a % 0x2 * 0x6, _0x2527dd(0x3ae))[_0x2527dd(0x42a)](_0x2e7102 ? 2.4 : 1.4, '\x22\x20ry=\x22')[_0x2527dd(0x42a)](_0x2e7102 ? 2.4 : 2.6, _0x2527dd(0x442))['concat'](_0x62f186, _0x2527dd(0x41f)))['join'](''), 0x578);
    }
    function _0x5af5e8() {
        const _0x197c69 = _0x5d0482;
        const _0x51a42a = _0x287c68[Math[_0x197c69(0x4cc)](Math[_0x197c69(0x1c4)]() * _0x287c68[_0x197c69(0x3df)])];
        const _0x34e118 = _0x27bddc(_0x197c69(0x219)['concat'](_0x51a42a, _0x197c69(0x1c1))[_0x197c69(0x42a)]([
            -0x4,
            -1.5,
            0x1,
            3.5
        ][_0x197c69(0x383)]((_0x3bd9ad, _0x160c2f) => _0x197c69(0x2d8)['concat'](_0x3bd9ad, _0x197c69(0x20a))[_0x197c69(0x42a)](_0x160c2f % 0x2 ? -0.8 : 0x0, _0x197c69(0x472)))['join'](''), _0x197c69(0x42c)), 0x0);
        if (!_0x34e118)
            return;
        _0x34e118[_0x197c69(0x2d0)]['add'](_0x197c69(0x1f3));
        _0x34e118[_0x197c69(0x19a)](_0x197c69(0x2ab), _0x4726fc => {
            const _0x52abde = _0x197c69;
            _0x4726fc[_0x52abde(0x1e8)]();
            _0x34e118['remove']();
            _0x27bddc(_0x3400e3(_0x51a42a, 0x1c, _0x52abde(0x2ba)['concat'](_0x2492fa(_0x52abde(0x414))['bug'], ')')), 0x640);
        });
    }
    const _0x45e546 = {
        'dog': _0x5d0482(0x3c0),
        'cat': _0x5d0482(0x16d),
        'pig': '🐷\x20Heo',
        'goat': _0x5d0482(0x4c2),
        'rabbit': _0x5d0482(0x25f),
        'mouse': _0x5d0482(0x253),
        'chicken': '🐔\x20Gà',
        'duck': '🦆\x20Vịt',
        'bird': '🐦\x20Chim',
        'roach': _0x5d0482(0x2e7),
        'none': _0x5d0482(0x1a1)
    };
    const _0x2cca5c = {
        'dog': 'Gâu!',
        'cat': _0x5d0482(0x2d4),
        'pig': _0x5d0482(0x18a),
        'goat': _0x5d0482(0x3ad),
        'rabbit': 'Chít!',
        'mouse': _0x5d0482(0x2bc),
        'chicken': _0x5d0482(0x194),
        'duck': 'Cạp\x20cạp!',
        'bird': _0x5d0482(0x343),
        'roach': _0x5d0482(0x142)
    };
    function _0x76c98e(_0x11c83e) {
        const _0x491a1b = _0x5d0482;
        const [_0x2b80e5, _0x52566f] = {
            'dog': [
                _0x491a1b(0x483),
                _0x491a1b(0x151)
            ],
            'cat': [
                '#8f8f99',
                '#5f5f6b'
            ],
            'pig': [
                _0x491a1b(0x27d),
                _0x491a1b(0x46d)
            ],
            'goat': [
                _0x491a1b(0x277),
                '#8d8371'
            ],
            'rabbit': [
                _0x491a1b(0x377),
                _0x491a1b(0x1b5)
            ],
            'mouse': [
                _0x491a1b(0x3cb),
                _0x491a1b(0x3c8)
            ],
            'chicken': [
                '#fff4e0',
                _0x491a1b(0x2fc)
            ],
            'duck': [
                _0x491a1b(0x3ff),
                '#e8890c'
            ],
            'bird': [
                _0x491a1b(0x283),
                _0x491a1b(0x168)
            ],
            'roach': [
                '#8a4a20',
                _0x491a1b(0x1d6)
            ]
        }[_0x11c83e] || [
            _0x491a1b(0x483),
            _0x491a1b(0x151)
        ];
        const _0x2f4d1a = (_0x118fe4, _0x3a9d0e, _0x81897d = _0x52566f) => 'stroke=\x22'[_0x491a1b(0x42a)](_0x81897d, _0x491a1b(0x480))['concat'](_0x3a9d0e, '\x22\x20fill=\x22none\x22\x20stroke-linecap=\x22round\x22\x20d=\x22')['concat'](_0x118fe4, '\x22');
        const _0x726733 = (_0x5111ec, _0x3371bc) => _0x5111ec[_0x491a1b(0x383)]((_0x54f821, _0x377629) => _0x491a1b(0x205)[_0x491a1b(0x42a)](_0x377629 % 0x2 * 0.35, 's\x22\x20')[_0x491a1b(0x42a)](_0x2f4d1a('M'[_0x491a1b(0x42a)](_0x54f821, '\x20')[_0x491a1b(0x42a)](_0x3371bc, 'V0'), 1.8), '/>'))[_0x491a1b(0x432)]('');
        const _0x1c4655 = (_0x102ed5, _0x159dbd, _0x42ded3) => _0x42ded3 ? '<path\x20'[_0x491a1b(0x42a)](_0x2f4d1a('M'['concat'](_0x102ed5 - 1.5, '\x20')[_0x491a1b(0x42a)](_0x159dbd, _0x491a1b(0x181)), 0.8, _0x491a1b(0x4b8)), '/>') : '<circle\x20cx=\x22'[_0x491a1b(0x42a)](_0x102ed5, _0x491a1b(0x20a))['concat'](_0x159dbd, _0x491a1b(0x22a));
        const _0x4faf74 = '<g\x20class=\x22pet-ball\x22><circle\x20cx=\x2215\x22\x20cy=\x22-3\x22\x20r=\x223\x22\x20fill=\x22#e03b30\x22/><path\x20d=\x22M12.5-4.5Q15-3\x2017.5-4.5\x22\x20stroke=\x22#fff\x22\x20stroke-width=\x220.8\x22\x20fill=\x22none\x22/></g>';
        const _0x30e97d = (_0x3e32ae, _0xaecb65, _0x4b7de6) => _0x491a1b(0x391)[_0x491a1b(0x42a)](_0x3e32ae, _0x491a1b(0x44e))['concat'](_0xaecb65, _0x491a1b(0x222))['concat'](_0x4b7de6, '</g>')['concat'](_0x4faf74);
        if (_0x11c83e === 'roach') {
            const _0x248e46 = _0x3db6ce => '<ellipse\x20cy=\x22-4\x22\x20rx=\x228\x22\x20ry=\x223.6\x22\x20fill=\x22'[_0x491a1b(0x42a)](_0x2b80e5, _0x491a1b(0x29c))[_0x491a1b(0x42a)](_0x2f4d1a(_0x491a1b(0x188), 0.7), _0x491a1b(0x498))[_0x491a1b(0x42a)](_0x52566f, '\x22/>')['concat'](_0x3db6ce ? '' : _0x491a1b(0x25b), _0x491a1b(0x3f5))[_0x491a1b(0x42a)](_0x2f4d1a(_0x491a1b(0x3bb), 0.8), '/>');
            const _0x5a8d1d = [
                -0x5,
                -0x1,
                0x3
            ][_0x491a1b(0x383)]((_0x360c02, _0x2dce4f) => _0x491a1b(0x205)[_0x491a1b(0x42a)](_0x2dce4f * 0.2, _0x491a1b(0x1ce))['concat'](_0x2f4d1a('M'[_0x491a1b(0x42a)](_0x360c02, _0x491a1b(0x4b4))[_0x491a1b(0x42a)](_0x360c02 + 0x2, _0x491a1b(0x4d6)), 0x1), '/>'))[_0x491a1b(0x432)]('') + _0x248e46();
            const _0x3c640c = '<path\x20'[_0x491a1b(0x42a)](_0x2f4d1a(_0x491a1b(0x156), 0x1), '/>');
            return _0x30e97d(_0x5a8d1d, _0x3c640c + _0x248e46(), _0x248e46(!![]));
        }
        if ([
                'chicken',
                _0x491a1b(0x18b),
                _0x491a1b(0x405)
            ][_0x491a1b(0x4d8)](_0x11c83e)) {
            const _0x5abe97 = (_0x10bdcf, _0x37c80b, _0x3346ec) => '<g\x20transform=\x22translate('[_0x491a1b(0x42a)](_0x10bdcf, '\x20')[_0x491a1b(0x42a)](_0x37c80b, ')\x22><circle\x20r=\x224\x22\x20fill=\x22')[_0x491a1b(0x42a)](_0x2b80e5, _0x491a1b(0x41f)) + (_0x11c83e === _0x491a1b(0x177) ? '<path\x20d=\x22M-2-3q1-4\x202-1q2-3\x202\x201Z\x22\x20fill=\x22#e03b30\x22/><circle\x20cx=\x223\x22\x20cy=\x223\x22\x20r=\x221.2\x22\x20fill=\x22#e03b30\x22/>' : '') + (_0x11c83e === _0x491a1b(0x18b) ? '<path\x20d=\x22M3-0.5h5q0\x202.5-5\x202.5Z\x22\x20fill=\x22#e8890c\x22/>' : '<path\x20d=\x22M3-1l4\x201.5-4\x201.5Z\x22\x20fill=\x22#e8890c\x22/>') + _0x1c4655(0x1, -0x1, _0x3346ec) + '</g>';
            const _0x22e2a7 = _0x4a3695 => _0x491a1b(0x286)[_0x491a1b(0x42a)](_0x4a3695 - 0x1, _0x491a1b(0x45b))[_0x491a1b(0x42a)](_0x52566f, _0x491a1b(0x231))[_0x491a1b(0x42a)](_0x4a3695, '\x22\x20rx=\x227.5\x22\x20ry=\x225.5\x22\x20fill=\x22')[_0x491a1b(0x42a)](_0x2b80e5, _0x491a1b(0x198))[_0x491a1b(0x42a)](_0x4a3695, '\x22\x20rx=\x224.5\x22\x20ry=\x222.8\x22\x20fill=\x22')[_0x491a1b(0x42a)](_0x52566f, '\x22\x20opacity=\x220.45\x22/>');
            const _0x553d7a = _0x11c83e === _0x491a1b(0x405) ? _0x22e2a7(-0x12) + _0x5abe97(0x6, -0x17) + '<path\x20class=\x22pet-wing\x22\x20d=\x22M-1-19Q-7-32\x203-28Q6-24\x203-19Z\x22\x20fill=\x22'['concat'](_0x52566f, _0x491a1b(0x41f)) : _0x726733([
                -0x2,
                0x3
            ], -0x4) + _0x22e2a7(-0x8) + _0x5abe97(0x6, -0xf);
            return _0x30e97d(_0x553d7a, _0x491a1b(0x17a)['concat'](_0x2f4d1a(_0x491a1b(0x1a2), 1.6, _0x491a1b(0x199)), '/>') + _0x22e2a7(-0x7) + _0x5abe97(0x5, -0xe), _0x22e2a7(-0x5) + _0x5abe97(0x5, -0x8, !![]));
        }
        const _0x88b800 = _0x11c83e === 'mouse' || _0x11c83e === _0x491a1b(0x34e);
        const _0x367c56 = (_0x179cca, _0x5f578e, _0x17af4e) => {
            const _0x35b4b5 = _0x491a1b;
            const _0x479e1e = {
                'cat': '<path\x20d=\x22M-3-2l1-6\x203\x204ZM1-4l3-4\x201\x206Z\x22\x20fill=\x22'[_0x35b4b5(0x42a)](_0x52566f, '\x22/>'),
                'pig': _0x35b4b5(0x38d)[_0x35b4b5(0x42a)](_0x52566f, _0x35b4b5(0x41f)),
                'goat': _0x35b4b5(0x17a)[_0x35b4b5(0x42a)](_0x2f4d1a('M-1-4q-2-6-6-6M2-4q0-6-3-8', 1.6, _0x35b4b5(0x26d)), _0x35b4b5(0x326))[_0x35b4b5(0x42a)](_0x52566f, _0x35b4b5(0x41f)),
                'rabbit': _0x35b4b5(0x2ef)['concat'](_0x2b80e5, _0x35b4b5(0x45c))['concat'](_0x52566f, '\x22\x20stroke-width=\x220.6\x22\x20transform=\x22rotate(-20\x20-2\x20-4)\x22/><ellipse\x20cx=\x221.5\x22\x20cy=\x22-8\x22\x20rx=\x221.7\x22\x20ry=\x226\x22\x20fill=\x22')[_0x35b4b5(0x42a)](_0x2b80e5, _0x35b4b5(0x45c))[_0x35b4b5(0x42a)](_0x52566f, _0x35b4b5(0x355)),
                'mouse': _0x35b4b5(0x41b)[_0x35b4b5(0x42a)](_0x2b80e5, '\x22\x20stroke=\x22')[_0x35b4b5(0x42a)](_0x52566f, _0x35b4b5(0x36d))
            }[_0x11c83e] || _0x35b4b5(0x271)[_0x35b4b5(0x42a)](_0x52566f, '\x22\x20transform=\x22rotate(20\x20-2.5\x200)\x22/>');
            const _0xf2dd9a = _0x11c83e === _0x35b4b5(0x200) ? _0x35b4b5(0x223) : _0x11c83e === _0x35b4b5(0x233) ? '<ellipse\x20cx=\x224\x22\x20cy=\x221.5\x22\x20rx=\x222\x22\x20ry=\x221.6\x22\x20fill=\x22'[_0x35b4b5(0x42a)](_0x52566f, _0x35b4b5(0x29c))[_0x35b4b5(0x42a)](_0x2f4d1a('M2\x204l0\x203', 1.4), '/>') : _0x35b4b5(0x2e3)['concat'](_0x11c83e === _0x35b4b5(0x398) ? 0x2 : 1.1, _0x35b4b5(0x46c))[_0x35b4b5(0x42a)](_0x11c83e === _0x35b4b5(0x398) ? _0x35b4b5(0x280) : _0x35b4b5(0x176), _0x35b4b5(0x41f));
            return '<g\x20transform=\x22translate('[_0x35b4b5(0x42a)](_0x179cca, '\x20')[_0x35b4b5(0x42a)](_0x5f578e, _0x35b4b5(0x1d0))[_0x35b4b5(0x42a)](_0x479e1e, '<circle\x20r=\x224.5\x22\x20fill=\x22')[_0x35b4b5(0x42a)](_0x2b80e5, _0x35b4b5(0x45c))['concat'](_0x52566f, _0x35b4b5(0x2a5))['concat'](_0x1c4655(1.5, -0x1, _0x17af4e))['concat'](_0xf2dd9a, '</g>');
        };
        const _0x49b203 = (_0xcb498e, _0x53f1a3) => _0x11c83e === _0x491a1b(0x34e) ? '<circle\x20cx=\x22'['concat'](_0xcb498e, _0x491a1b(0x20a))[_0x491a1b(0x42a)](_0x53f1a3, '\x22\x20r=\x222.6\x22\x20fill=\x22#fff\x22\x20stroke=\x22')[_0x491a1b(0x42a)](_0x52566f, _0x491a1b(0x3ed)) : _0x491a1b(0x3f5)[_0x491a1b(0x42a)](_0x2f4d1a('M'[_0x491a1b(0x42a)](_0xcb498e, '\x20')[_0x491a1b(0x42a)](_0x53f1a3) + ({
            'pig': _0x491a1b(0x15d),
            'goat': _0x491a1b(0x454),
            'mouse': _0x491a1b(0x2d1),
            'cat': _0x491a1b(0x2a4)
        }[_0x11c83e] || _0x491a1b(0x149)), _0x11c83e === _0x491a1b(0x469) ? 0x1 : 0x2), '/>');
        const _0x1b7879 = _0x11c83e === _0x491a1b(0x200) ? 0x9 : 0x8, _0x2ce7ea = _0x11c83e === _0x491a1b(0x200) ? 0x6 : 4.5;
        const _0x378cf5 = (_0x36ca15, _0x293f5e = '') => '<ellipse\x20cy=\x22'[_0x491a1b(0x42a)](_0x36ca15, _0x491a1b(0x3ae))[_0x491a1b(0x42a)](_0x1b7879, _0x491a1b(0x1b3))[_0x491a1b(0x42a)](_0x2ce7ea, '\x22\x20fill=\x22')[_0x491a1b(0x42a)](_0x2b80e5, _0x491a1b(0x45c))[_0x491a1b(0x42a)](_0x52566f, _0x491a1b(0x471))[_0x491a1b(0x42a)](_0x293f5e, '/>');
        const _0x57e72b = _0x30e97d(_0x726733([
            -0x5,
            -0x2,
            0x3,
            0x6
        ], -0x4) + _0x49b203(-_0x1b7879 + 0x1, -0x7) + _0x378cf5(-0x6) + _0x367c56(0x8, -0xb), _0x49b203(-0x5, -0x2) + _0x491a1b(0x207)['concat'](_0x2b80e5, _0x491a1b(0x45c))['concat'](_0x52566f, _0x491a1b(0x2ae))[_0x491a1b(0x42a)](_0x52566f, _0x491a1b(0x29c))[_0x491a1b(0x42a)](_0x2f4d1a('M3-7V0M6-7V0', 1.8), '/>') + _0x367c56(0x5, -0xd), _0x49b203(-_0x1b7879 + 0x1, -0x2) + _0x378cf5(-3.8) + _0x367c56(0x8, -3.5, !![]));
        return _0x88b800 ? _0x57e72b['replace'](_0x491a1b(0x391), _0x491a1b(0x256)) : _0x57e72b;
    }
    function _0x2020b2(_0x2da6df) {
        const _0x35d4f2 = _0x5d0482;
        if (_0x2da6df !== _0x2cfc07)
            return;
        const _0x32a8d9 = _0x2da6df[_0x35d4f2(0x495)](_0x35d4f2(0x35e));
        if (!_0x32a8d9)
            return;
        const _0x35b2d5 = _0xbac3fa => {
            const _0x4cc555 = _0x35d4f2;
            _0x2da6df[_0x4cc555(0x468)] = setTimeout(() => _0x2020b2(_0x2da6df), _0xbac3fa);
        };
        const _0x3c7dbe = _0x2da6df[_0x35d4f2(0x495)](_0x35d4f2(0x3ab));
        _0x3c7dbe[_0x35d4f2(0x208)][_0x35d4f2(0x1af)] = _0x35d4f2(0x445);
        if (_0x40d147[_0x35d4f2(0x202)] === _0x35d4f2(0x378)) {
            _0x2da6df[_0x35d4f2(0x464)][_0x35d4f2(0x43c)] = _0x35d4f2(0x16a);
            return;
        }
        if (_0x2da6df[_0x35d4f2(0x464)][_0x35d4f2(0x43c)] !== 'walk') {
            let _0x5816cc = _0x2da6df[_0x35d4f2(0x196)];
            while (Math[_0x35d4f2(0x4b6)](_0x5816cc - _0x2da6df[_0x35d4f2(0x196)]) < 0x14)
                _0x5816cc = 0xc + Math['random']() * 0x7e;
            const _0x4dbb6a = Math['abs'](_0x5816cc - _0x2da6df[_0x35d4f2(0x196)]) / 0x8;
            _0x2da6df['querySelector']('.pet-turn')['style']['transform'] = 'scaleX('[_0x35d4f2(0x42a)](_0x5816cc > _0x2da6df['petX'] ? 0x1 : -0x1, ')');
            _0x2da6df[_0x35d4f2(0x464)][_0x35d4f2(0x43c)] = _0x35d4f2(0x438);
            _0x32a8d9['style'][_0x35d4f2(0x3e8)] = _0x35d4f2(0x4c1)[_0x35d4f2(0x42a)](_0x4dbb6a, _0x35d4f2(0x15a));
            _0x32a8d9[_0x35d4f2(0x208)][_0x35d4f2(0x241)] = _0x35d4f2(0x174)['concat'](_0x5816cc, _0x35d4f2(0x2f6));
            _0x2da6df['petX'] = _0x5816cc;
            _0x35b2d5(_0x4dbb6a * 0x3e8);
        } else {
            const [_0x542122, _0x57473b] = [
                [
                    _0x35d4f2(0x16a),
                    0x1b58
                ],
                [
                    _0x35d4f2(0x269),
                    0x2710
                ],
                [
                    _0x35d4f2(0x34c),
                    0x4e20
                ]
            ][Math['floor'](Math[_0x35d4f2(0x1c4)]() * 0x3)];
            _0x2da6df[_0x35d4f2(0x464)]['pose'] = _0x542122;
            if (_0x542122 === _0x35d4f2(0x34c)) {
                _0x3c7dbe[_0x35d4f2(0x25c)]('x', _0x2da6df[_0x35d4f2(0x196)]);
                _0x3c7dbe[_0x35d4f2(0x208)][_0x35d4f2(0x1af)] = '';
            }
            _0x35b2d5(_0x57473b + Math[_0x35d4f2(0x1c4)]() * 0xfa0);
        }
    }
    function _0x2485d8(_0x330743, _0x3e45d8, _0x2fb1cc, _0x82bfd, _0x1a21d5) {
        const _0x3826bb = _0x5d0482;
        const _0x367664 = _0x40d147[_0x3826bb(0x23a)] !== _0x3826bb(0x378);
        const _0x4bda6b = _0x40d147[_0x3826bb(0x2e5)] || _0x3826bb(0x398);
        const _0x393319 = _0x330743[_0x3826bb(0x495)](_0x3826bb(0x170));
        if (!_0x393319)
            return;
        const _0x3352d3 = ''[_0x3826bb(0x42a)](_0x367664, '|')[_0x3826bb(0x42a)](_0x4bda6b, '|')['concat'](_0x40d147[_0x3826bb(0x202)]);
        if (_0x2cfc07 && (_0x53cc2d[_0x3826bb(0x38e)] !== _0x3e45d8 || _0x2cfc07[_0x3826bb(0x464)][_0x3826bb(0x24c)] !== _0x3352d3)) {
            clearTimeout(_0x2cfc07['petTimer']);
            _0x2cfc07[_0x3826bb(0x2fe)]();
            _0x2cfc07 = null;
        }
        if (_0x53cc2d['issue'] !== _0x3e45d8)
            _0x53cc2d = {
                'issue': _0x3e45d8,
                'crop': _0x2fb1cc,
                'stage': _0x82bfd,
                'nextBug': _0x1a21d5 + 0x1f40,
                'busy': 0x0
            };
        _0x53cc2d['crop'] = _0x2fb1cc;
        _0x53cc2d['stage'] = _0x82bfd;
        if (!_0x367664 && _0x4bda6b === _0x3826bb(0x445))
            return;
        if (!_0x2cfc07) {
            _0x2cfc07 = document[_0x3826bb(0x1f2)]('http://www.w3.org/2000/svg', 'svg');
            _0x2cfc07['setAttribute'](_0x3826bb(0x45e), _0x3826bb(0x337));
            _0x2cfc07[_0x3826bb(0x25c)]('class', 'farm-fun');
            _0x2cfc07[_0x3826bb(0x464)]['key'] = _0x3352d3;
            _0x2cfc07[_0x3826bb(0x2e4)] = (_0x4bda6b === _0x3826bb(0x445) ? '' : _0x3826bb(0x392)[_0x3826bb(0x42a)](_0x76c98e(_0x4bda6b), _0x3826bb(0x29b))) + _0x3826bb(0x4bf) + (_0x367664 ? '<g\x20class=\x22water-btn\x22><circle\x20cx=\x228\x22\x20cy=\x228\x22\x20r=\x226\x22\x20fill=\x22#ffffff\x22\x20opacity=\x220.85\x22/><path\x20d=\x22M8\x204Q12\x209\x2011\x2010.5A3\x203\x200\x200\x201\x205\x2010.5Q4\x209\x208\x204Z\x22\x20fill=\x22#3b9dff\x22/><title>Tưới\x20nước</title></g>' : '');
            const _0x1089c5 = _0x2cfc07[_0x3826bb(0x495)]('.water-btn');
            if (_0x1089c5)
                _0x1089c5[_0x3826bb(0x19a)]('click', _0x4f1b18 => {
                    const _0x19a96d = _0x3826bb;
                    _0x4f1b18[_0x19a96d(0x1e8)]();
                    _0xb47594(_0x330743);
                });
            const _0x5cd5a6 = _0x2cfc07['querySelector']('.pet-turn');
            if (_0x5cd5a6)
                _0x5cd5a6[_0x3826bb(0x19a)](_0x3826bb(0x2ab), _0x303a1f => {
                    const _0x2a133c = _0x3826bb;
                    _0x303a1f[_0x2a133c(0x1e8)]();
                    _0x5bfd80(_0x2cfc07[_0x2a133c(0x495)](_0x2a133c(0x23d)), 'pet-jump');
                    if (_0x2cfc07[_0x2a133c(0x464)][_0x2a133c(0x43c)] === 'sleep') {
                        _0x2cfc07[_0x2a133c(0x464)][_0x2a133c(0x43c)] = _0x2a133c(0x16a);
                        _0x2cfc07[_0x2a133c(0x495)]('.pet-zz')[_0x2a133c(0x208)][_0x2a133c(0x1af)] = 'none';
                    }
                    const _0x51a5cb = _0x5cd5a6[_0x2a133c(0x243)](), _0x3fc285 = _0x2cfc07[_0x2a133c(0x243)]();
                    const _0x2cc67c = (_0x51a5cb[_0x2a133c(0x291)] + _0x51a5cb[_0x2a133c(0x1f9)] / 0x2 - _0x3fc285['left']) / _0x3fc285['width'] * 0x9a;
                    _0x27bddc(_0x3400e3(_0x2cc67c, 0x1c, _0x2cca5c[_0x4bda6b] || _0x2a133c(0x1e9)) + _0x2d2563(_0x2cc67c + 0xa, 0x1e, 0.2), 0x640);
                });
            _0x2cfc07[_0x3826bb(0x196)] = 0x78;
            _0x2cfc07['dataset'][_0x3826bb(0x43c)] = _0x3826bb(0x16a);
            const _0x30f0ff = _0x2cfc07;
            _0x30f0ff[_0x3826bb(0x468)] = setTimeout(() => _0x2020b2(_0x30f0ff), 0xbb8);
        }
        if (_0x2cfc07[_0x3826bb(0x40c)] !== _0x393319) {
            _0x393319[_0x3826bb(0x3ee)](_0x2cfc07);
        }
        if (_0x367664 && _0x1a21d5 >= _0x53cc2d[_0x3826bb(0x3d2)] && !_0x2cfc07[_0x3826bb(0x495)]('.bug-wrap')) {
            _0x53cc2d[_0x3826bb(0x3d2)] = _0x1a21d5 + 0xafc8 + Math[_0x3826bb(0x1c4)]() * 0xafc8;
            if (_0x82bfd && ![
                    'seed',
                    _0x3826bb(0x4c8),
                    _0x3826bb(0x31d),
                    _0x3826bb(0x48f),
                    'harvest'
                ]['includes'](_0x82bfd))
                _0x5af5e8();
        }
    }
    function _0x408696(_0x425051, _0x144226) {
        const _0x404f72 = _0x5d0482;
        if (!_0x5c8873)
            return;
        const _0xba164e = _0x5c8873['querySelector']('.panel');
        const _0xad71cb = _0x5c8873[_0x404f72(0x38f)]('mr-farm');
        if (!_0xba164e || !_0xad71cb)
            return;
        const _0x432886 = _0x40d147[_0x404f72(0x323)] === 'farm';
        _0xba164e[_0x404f72(0x2d0)][_0x404f72(0x493)](_0x404f72(0x19b), _0x432886);
        if (!_0x432886)
            return;
        const _0x230e46 = _0x4998de[_0x40d147[_0x404f72(0x19e)]] ? _0x40d147[_0x404f72(0x19e)] : _0x404f72(0x341);
        const _0x17867b = _0x22e832 ? _0x22e832[_0x404f72(0x1c6)]() : null;
        const _0x29c2af = _0x5b5308 ? _0x5b5308[_0x404f72(0x1c6)]() : null;
        const _0xede515 = _0x577435();
        const _0x1ef1a0 = _0x17867b && _0x29c2af ? _0x1cae8b(_0x144226, _0x57e254, _0x17867b, _0x29c2af, _0xede515, _0x4698f5) : null;
        let _0x36f4c2 = 0x0, _0x14395d = null, _0x5cac83 = '#22A06B', _0x12a10f = _0x404f72(0x4b9), _0x14df22 = '';
        if (_0x17867b && _0x29c2af) {
            const _0x3b57b5 = _0x57e254 && _0x57e254 < _0x17867b ? _0x57e254 : _0x17867b - 0xc * 0x36ee80;
            const _0x13a730 = _0x3fa229 => Math[_0x404f72(0x4d0)](Math['max'](0x0, Math[_0x404f72(0x19d)](0x64, (_0x3fa229 - _0x3b57b5) / (_0x29c2af - _0x3b57b5) * 0x64)));
            _0x36f4c2 = _0xede515 ? 0x64 : _0x13a730(_0x144226);
            _0x14395d = _0x13a730(_0x17867b);
            if (!_0xede515)
                _0x5cac83 = _0x29c2af - _0x144226 <= 0x1b7740 ? _0x404f72(0x255) : _0x144226 > _0x17867b ? '#d9730d' : _0x17867b - _0x144226 <= 0x36ee80 ? _0x404f72(0x430) : _0x404f72(0x1a6);
            const _0x1d5818 = _0x435f80(_0x22e832), _0x307da6 = _0x435f80(_0x5b5308);
            _0x12a10f = ''[_0x404f72(0x42a)](_0x1d5818[_0x404f72(0x1d5)], ':')['concat'](_0x1d5818['minute']);
            _0x14df22 = ''['concat'](_0x307da6[_0x404f72(0x1d5)], ':')['concat'](_0x307da6[_0x404f72(0x36f)]);
        }
        const _0x5e3ea8 = [
            _0x425051,
            _0x230e46,
            _0x1ef1a0,
            _0x12a10f,
            _0x14df22,
            _0x36f4c2,
            _0x5cac83,
            _0x2924e6,
            _0x40d147[_0x404f72(0x202)],
            _0x40d147[_0x404f72(0x23a)],
            _0x40d147[_0x404f72(0x2e5)],
            _0x435f80(new Date(_0x144226))[_0x404f72(0x1d5)]
        ][_0x404f72(0x432)]('|');
        if (_0x5e3ea8 === _0x526b63 && _0xad71cb[_0x404f72(0x373)]) {
            _0x2485d8(_0xad71cb, _0x425051, _0x230e46, _0x1ef1a0, _0x144226);
            return;
        }
        _0x526b63 = _0x5e3ea8;
        _0xad71cb[_0x404f72(0x464)][_0x404f72(0x202)] = _0x40d147[_0x404f72(0x202)] || _0x404f72(0x18e);
        _0xad71cb[_0x404f72(0x2e4)] = _0x404f72(0x1d1)['concat'](_0x306556(_0x230e46, _0x1ef1a0, _0x36f4c2, _0x14395d, _0x2924e6), _0x404f72(0x2c0))[_0x404f72(0x42a)](_0x1ef1a0 ? _0x1be3a3[_0x1ef1a0] : _0x404f72(0x1df), '\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22farm-water\x22\x20style=\x22width:')[_0x404f72(0x42a)](_0x36f4c2, _0x404f72(0x462))[_0x404f72(0x42a)](_0x5cac83, _0x404f72(0x319))[_0x404f72(0x42a)](_0x14395d === null ? '' : _0x404f72(0x267)[_0x404f72(0x42a)](_0x14395d, '%\x22></div>'), '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22farm-info\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22farm-target\x22\x20title=\x22Target\x22\x20style=\x22left:')[_0x404f72(0x42a)](_0x14395d === null ? 0x32 : Math[_0x404f72(0x247)](0xa, Math[_0x404f72(0x19d)](0x46, _0x14395d)), _0x404f72(0x175))['concat'](_0x12a10f, '</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22farm-deadline\x22\x20title=\x22Deadline\x22>')[_0x404f72(0x42a)](_0x14df22, _0x404f72(0x14b));
        _0x2485d8(_0xad71cb, _0x425051, _0x230e46, _0x1ef1a0, _0x144226);
    }
    async function _0x1f2705(_0x3e7a9d) {
        const _0x2abf4b = _0x5d0482;
        if (_0x2dc791)
            return;
        _0x2dc791 = !![];
        try {
            const _0x7b6335 = await fetch(_0x2abf4b(0x46b)['concat'](_0x3e7a9d, _0x2abf4b(0x203))[_0x2abf4b(0x42a)](Date['now']()), {
                'headers': {
                    'Accept': _0x2abf4b(0x158),
                    'Cache-Control': _0x2abf4b(0x3ea),
                    'Pragma': 'no-cache'
                },
                'cache': _0x2abf4b(0x29a),
                'credentials': _0x2abf4b(0x39c)
            });
            if (!_0x7b6335['ok'])
                throw new Error(_0x2abf4b(0x15b) + _0x7b6335[_0x2abf4b(0x4ca)]);
            const _0x55b90d = await _0x7b6335[_0x2abf4b(0x3d0)]();
            const _0x4e207c = location[_0x2abf4b(0x183)][_0x2abf4b(0x28f)](/\/browse\/([^?#]+)/);
            if (!_0x4e207c || _0x4e207c[0x1] !== _0x3e7a9d)
                return;
            if (_0x55b90d && _0x55b90d['fields']) {
                const _0x3e7ce6 = _0x55b90d[_0x2abf4b(0x358)];
                let _0x15b39d = null;
                if (_0x3e7ce6[_0x2abf4b(0x34f)] && typeof _0x3e7ce6[_0x2abf4b(0x34f)] === _0x2abf4b(0x401)) {
                    const _0x5b2b15 = _0x3e7ce6[_0x2abf4b(0x34f)]['match'](/Created:\s*(\d{4})-(\d{2})-(\d{2})/i);
                    if (_0x5b2b15)
                        _0x15b39d = new Date(Date[_0x2abf4b(0x4b1)](parseInt(_0x5b2b15[0x1]), parseInt(_0x5b2b15[0x2]) - 0x1, parseInt(_0x5b2b15[0x3]), 0xc, 0x0, 0x0));
                }
                if (!_0x15b39d && _0x3e7ce6[_0x2abf4b(0x352)])
                    _0x15b39d = new Date(_0x3e7ce6[_0x2abf4b(0x352)]);
                if (!_0x15b39d && _0x3e7ce6[_0x2abf4b(0x144)])
                    _0x15b39d = new Date(_0x3e7ce6[_0x2abf4b(0x144)]);
                _0x268892 = _0x15b39d;
                _0x57e254 = _0x3e7ce6[_0x2abf4b(0x144)] ? new Date(_0x3e7ce6[_0x2abf4b(0x144)])[_0x2abf4b(0x1c6)]() : null;
                const _0x5be91b = _0x3e7ce6['resolutiondate'] || _0x3e7ce6[_0x2abf4b(0x374)];
                _0x4698f5 = _0x5be91b ? new Date(_0x5be91b)[_0x2abf4b(0x1c6)]() : null;
                _0x5b5308 = _0x3e7ce6['customfield_10701'] ? new Date(_0x3e7ce6['customfield_10701']) : null;
                _0x22e832 = _0x3e7ce6[_0x2abf4b(0x49f)] ? new Date(_0x3e7ce6[_0x2abf4b(0x49f)]) : null;
                let _0x430ccf = _0x3e7ce6['customfield_10602'] ? typeof _0x3e7ce6[_0x2abf4b(0x41d)] === _0x2abf4b(0x401) ? _0x3e7ce6['customfield_10602'] : _0x3e7ce6['customfield_10602'][_0x2abf4b(0x4c3)] : null;
                _0x4f072e = _0x38325c(_0x430ccf);
                _0x4a0dc1 = _0x38325c(_0x54ac16(_0x3e7ce6[_0x2abf4b(0x4a2)]));
                const _0x52a43d = (_0x3e7ce6[_0x2abf4b(0x4a2)] || '')['toLowerCase']();
                _0x586373 = _0x52a43d[_0x2abf4b(0x4d8)](_0x2abf4b(0x13a)) || _0x52a43d[_0x2abf4b(0x4d8)]('urcxo') || _0x52a43d[_0x2abf4b(0x4d8)](_0x2abf4b(0x30f));
                let _0x2d040b = _0x3e7ce6['customfield_10800'] ? _0x3e7ce6['customfield_10800'][_0x2abf4b(0x3e5)] || _0x3e7ce6['customfield_10800'][_0x2abf4b(0x4c3)] || _0x3e7ce6[_0x2abf4b(0x2a6)] : _0x2abf4b(0x425);
                _0x5129d4 = _0x2175db(_0x2d040b);
                if (_0x3e7ce6[_0x2abf4b(0x332)] && _0x3e7ce6['assignee']['displayName']) {
                    _0x325462 = _0x3e7ce6['assignee'][_0x2abf4b(0x3e5)];
                    _0x4d2b83 = _0x2175db(_0x325462);
                } else {
                    _0x325462 = '';
                    _0x4d2b83 = _0x2abf4b(0x425);
                }
                _0x2924e6 = _0x3e7ce6[_0x2abf4b(0x4ca)] && _0x3e7ce6[_0x2abf4b(0x4ca)][_0x2abf4b(0x4d7)] ? _0x3e7ce6['status']['name']['trim']()[_0x2abf4b(0x3d9)]() : null;
            }
        } catch (_0x24aa01) {
            console['warn'](_0x2abf4b(0x333), _0x24aa01);
        } finally {
            _0x2dc791 = ![];
        }
    }
    function _0x577435() {
        const _0x246ada = _0x5d0482;
        return _0x2924e6 === _0x246ada(0x381) || _0x2924e6 === 'done' || _0x2924e6 === _0x246ada(0x439);
    }
    let _0x5c8873 = null;
    let _0x149597 = null;
    function _0x4c8370() {
        const _0x428c90 = _0x5d0482;
        if (!document['documentElement'])
            return;
        const _0x8f9711 = document[_0x428c90(0x38f)]('mervyn-shadow-host');
        if (_0x8f9711) {
            if (_0x8f9711[_0x428c90(0x3e9)]) {
                _0x5c8873 = _0x8f9711['shadowRoot'];
                return;
            } else {
                _0x8f9711[_0x428c90(0x2fe)]();
            }
        }
        const _0x5356b2 = document['createElement'](_0x428c90(0x2e0));
        _0x5356b2['id'] = _0x428c90(0x150);
        _0x5356b2['style'][_0x428c90(0x17c)] = _0x428c90(0x304);
        _0x21fe26(_0x5356b2);
        document[_0x428c90(0x3e7)][_0x428c90(0x3ee)](_0x5356b2);
        _0x5c8873 = _0x5356b2[_0x428c90(0x1e3)]({ 'mode': _0x428c90(0x339) });
        const _0x474b15 = document[_0x428c90(0x421)](_0x428c90(0x208));
        _0x474b15[_0x428c90(0x3d7)] = '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host\x20{\x20--bg-panel:\x20#ffffff;\x20--border-color:\x20#dfe1e6;\x20--text-primary:\x20#172b4d;\x20--text-label:\x20#5e6c84;\x20--bg-box:\x20#ebecf0;\x20--bg-action:\x20#fafbfc;\x20--box-shadow:\x200\x204px\x2012px\x20rgba(9,\x2030,\x2066,\x200.15);\x20--marker-color:\x20#172b4d;\x20--track-bg:\x20#ebecf0;\x20--header-bg:\x20#f4f5f7;\x20--interval-color:\x20rgba(9,\x2030,\x2066,\x200.35);\x20--btn-neutral-bg:\x20#091e420f;\x20--btn-neutral-hover:\x20#091e4224;\x20--btn-neutral-text:\x20#42526e;\x20--btn-slack-bg:\x20#1d2125;\x20--btn-slack-text:\x20#ffffff;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode)\x20{\x20--bg-panel:\x20#22272b;\x20--border-color:\x20#454f59;\x20--text-primary:\x20#b6c2cf;\x20--text-label:\x20#8c9bab;\x20--bg-box:\x20#2c333a;\x20--bg-action:\x20#1d2125;\x20--box-shadow:\x200\x204px\x2016px\x20rgba(0,\x200,\x200,\x200.6);\x20--marker-color:\x20#b6c2cf;\x20--track-bg:\x20#2c333a;\x20--header-bg:\x20#1d2125;\x20--interval-color:\x20rgba(255,\x20255,\x20255,\x200.35);\x20--btn-neutral-bg:\x20#a6c5e229;\x20--btn-neutral-hover:\x20#a6c5e23d;\x20--btn-neutral-text:\x20#b6c2cf;\x20--btn-slack-bg:\x20#b6c2cf;\x20--btn-slack-text:\x20#1d2125;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x201.\x20IRIDESCENT\x20GLASS\x20THEME\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.panel,\x20:host(.theme-iridescent)\x20.settings-content,\x20:host(.theme-iridescent)\x20.dashboard-panel\x20{\x20background:\x20linear-gradient(135deg,\x20rgba(255,\x20230,\x20240,\x200.75),\x20rgba(230,\x20245,\x20255,\x200.75),\x20rgba(245,\x20235,\x20255,\x200.75))\x20!important;\x20backdrop-filter:\x20blur(20px)\x20saturate(180%);\x20-webkit-backdrop-filter:\x20blur(20px)\x20saturate(180%);\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.8);\x20box-shadow:\x200\x208px\x2032px\x200\x20rgba(31,\x2038,\x20135,\x200.12);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.panel,\x20:host(.dark-mode.theme-iridescent)\x20.settings-content,\x20:host(.dark-mode.theme-iridescent)\x20.dashboard-panel\x20{\x20background:\x20linear-gradient(135deg,\x20rgba(80,\x2050,\x20100,\x200.65),\x20rgba(40,\x2070,\x20110,\x200.65),\x20rgba(60,\x2050,\x2090,\x200.65))\x20!important;\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.15);\x20box-shadow:\x200\x208px\x2032px\x200\x20rgba(0,\x200,\x200,\x200.5);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.oslo-clock,\x20:host(.theme-iridescent)\x20.progress-container,\x20:host(.theme-iridescent)\x20.action-zone,\x20:host(.theme-iridescent)\x20.db-header\x20{\x20background:\x20transparent\x20!important;\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.3)\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.oslo-clock,\x20:host(.dark-mode.theme-iridescent)\x20.progress-container,\x20:host(.dark-mode.theme-iridescent)\x20.action-zone,\x20:host(.dark-mode.theme-iridescent)\x20.db-header\x20{\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.08)\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.progress-details\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.3)\x20!important;\x20box-shadow:\x20inset\x200\x201px\x203px\x20rgba(255,\x20255,\x20255,\x200.7);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.progress-details\x20{\x20background:\x20rgba(0,\x200,\x200,\x200.25)\x20!important;\x20box-shadow:\x20inset\x200\x201px\x203px\x20rgba(255,\x20255,\x20255,\x200.1);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.box\x20{\x20box-shadow:\x200\x202px\x206px\x20rgba(0,0,0,0.08);\x20border:\x201px\x20solid\x20rgba(255,255,255,0.4);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.box\x20{\x20box-shadow:\x200\x202px\x206px\x20rgba(0,0,0,0.3);\x20border:\x201px\x20solid\x20rgba(255,255,255,0.15);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.btn-tool\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.4)\x20!important;\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.5);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.btn-tool:hover\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.7)\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.btn-tool\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.1)\x20!important;\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.1);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.btn-tool:hover\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.2)\x20!important;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x202.\x20APPLE\x20VISIONOS\x20LIQUID\x20GLASS\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.panel,\x20:host(.theme-liquid)\x20.settings-content,\x20:host(.theme-liquid)\x20.dashboard-panel\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.12)\x20!important;\x20backdrop-filter:\x20blur(40px)\x20saturate(180%)\x20brightness(110%);\x20-webkit-backdrop-filter:\x20blur(40px)\x20saturate(180%)\x20brightness(110%);\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.4);\x20border-radius:\x2018px;\x20box-shadow:\x200\x2016px\x2040px\x20rgba(0,\x200,\x200,\x200.12),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.8);\x20transition:\x20all\x200.5s\x20cubic-bezier(0.16,\x201,\x200.3,\x201);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.panel::after,\x20:host(.theme-liquid)\x20.settings-content::after,\x20:host(.theme-liquid)\x20.dashboard-panel::after\x20{\x20content:\x20\x27\x27;\x20position:\x20absolute;\x20top:\x200;\x20left:\x200;\x20right:\x200;\x20height:\x2045%;\x20background:\x20linear-gradient(180deg,\x20rgba(255,255,255,0.2)\x200%,\x20transparent\x20100%);\x20pointer-events:\x20none;\x20z-index:\x201;\x20border-radius:\x2018px\x2018px\x200\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.panel,\x20:host(.dark-mode.theme-liquid)\x20.settings-content,\x20:host(.dark-mode.theme-liquid)\x20.dashboard-panel\x20{\x20background:\x20rgba(20,\x2020,\x2022,\x200.25)\x20!important;\x20backdrop-filter:\x20blur(40px)\x20saturate(180%)\x20brightness(120%);\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.15);\x20box-shadow:\x200\x2016px\x2040px\x20rgba(0,\x200,\x200,\x200.4),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.2);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.panel::after,\x20:host(.dark-mode.theme-liquid)\x20.settings-content::after,\x20:host(.dark-mode.theme-liquid)\x20.dashboard-panel::after\x20{\x20background:\x20linear-gradient(180deg,\x20rgba(255,255,255,0.08)\x200%,\x20transparent\x20100%);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.oslo-clock,\x20:host(.theme-liquid)\x20.progress-container,\x20:host(.theme-liquid)\x20.action-zone,\x20:host(.theme-liquid)\x20.db-header\x20{\x20background:\x20transparent\x20!important;\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.15)\x20!important;\x20position:\x20relative;\x20z-index:\x202;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.oslo-clock,\x20:host(.dark-mode.theme-liquid)\x20.progress-container,\x20:host(.dark-mode.theme-liquid)\x20.action-zone,\x20:host(.dark-mode.theme-liquid)\x20.db-header\x20{\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.08)\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.box\x20{\x20background:\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2035%,\x20rgba(255,255,255,0.3))\x20!important;\x20backdrop-filter:\x20blur(12px);\x20-webkit-backdrop-filter:\x20blur(12px);\x20border:\x201px\x20solid\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2060%,\x20rgba(255,255,255,0.6));\x20color:\x20#172B4D\x20!important;\x20border-radius:\x208px;\x20box-shadow:\x200\x204px\x2012px\x20rgba(0,0,0,0.05),\x20inset\x200\x201px\x201px\x20rgba(255,255,255,0.6);\x20transition:\x20all\x200.4s\x20cubic-bezier(0.16,\x201,\x200.3,\x201);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.box\x20{\x20background:\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2040%,\x20rgba(0,0,0,0.4))\x20!important;\x20border:\x201px\x20solid\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2060%,\x20rgba(255,255,255,0.15));\x20color:\x20#ffffff\x20!important;\x20box-shadow:\x200\x204px\x2012px\x20rgba(0,0,0,0.3),\x20inset\x200\x201px\x201px\x20rgba(255,255,255,0.15);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.box:hover\x20{\x20transform:\x20translateY(-1px)\x20scale(1.02);\x20box-shadow:\x200\x206px\x2016px\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2040%,\x20transparent),\x20inset\x200\x201px\x201px\x20rgba(255,255,255,0.8);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.progress-details\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.2)\x20!important;\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.3);\x20box-shadow:\x20inset\x200\x201px\x202px\x20rgba(255,\x20255,\x20255,\x200.6);\x20border-radius:\x208px;\x20position:\x20relative;\x20z-index:\x202;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.progress-details\x20{\x20background:\x20rgba(0,\x200,\x200,\x200.2)\x20!important;\x20border-color:\x20rgba(255,255,255,0.1);\x20box-shadow:\x20inset\x200\x201px\x202px\x20rgba(255,\x20255,\x20255,\x200.05);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.btn-tool\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.2)\x20!important;\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.4);\x20box-shadow:\x200\x202px\x208px\x20rgba(0,0,0,0.05),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.8);\x20border-radius:\x208px;\x20position:\x20relative;\x20z-index:\x202;\x20transition:\x20all\x200.3s\x20cubic-bezier(0.16,\x201,\x200.3,\x201);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.btn-tool:hover\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.4)\x20!important;\x20transform:\x20translateY(-2px)\x20scale(1.05);\x20box-shadow:\x200\x206px\x2012px\x20rgba(0,0,0,0.1),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x201);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.btn-tool\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.05)\x20!important;\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.1);\x20box-shadow:\x200\x202px\x208px\x20rgba(0,0,0,0.2),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.1);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.btn-tool:hover\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.15)\x20!important;\x20box-shadow:\x200\x206px\x2012px\x20rgba(0,0,0,0.4),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.25);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x20DASHBOARD\x20RADAR\x20PANEL\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.dashboard-panel\x20{\x20width:\x20282px;\x20background:\x20var(--bg-panel);\x20border:\x201px\x20solid\x20var(--border-color);\x20border-radius:\x2012px;\x20box-shadow:\x20var(--box-shadow);\x20font-family:\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif;\x20display:\x20none;\x20flex-direction:\x20column;\x20overflow:\x20visible;\x20position:\x20relative;\x20z-index:\x2010;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-header\x20{\x20padding:\x2011px\x2012px;\x20font-size:\x2010px;\x20font-weight:\x20800;\x20text-align:\x20center;\x20background:\x20var(--header-bg);\x20color:\x20var(--text-primary);\x20border-bottom:\x201px\x20solid\x20var(--border-color);\x20border-radius:\x2012px\x2012px\x200\x200;\x20letter-spacing:\x200.6px;\x20display:\x20flex;\x20justify-content:\x20space-between;\x20align-items:\x20center;\x20position:\x20relative;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-header\x20.btn-settings\x20{\x20position:\x20relative;\x20top:\x200;\x20left:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-filter-active::after\x20{\x20content:\x20\x27\x27;\x20position:\x20absolute;\x20top:\x201px;\x20right:\x201px;\x20width:\x206px;\x20height:\x206px;\x20border-radius:\x2050%;\x20background:\x20#EF4444;\x20box-shadow:\x200\x200\x200\x201.5px\x20var(--header-bg);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Popup\x20lọc\x20theo\x20màu\x20Deadline\x20-\x20neo\x20ngay\x20dưới\x20header,\x20không\x20bị\x20che\x20khuất\x20bởi\x20list\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-popup\x20{\x20display:\x20none;\x20position:\x20absolute;\x20bottom:\x20calc(100%\x20+\x208px);\x20right:\x208px;\x20width:\x20200px;\x20z-index:\x20999999;\x20font-family:\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif;\x20background:\x20var(--bg-panel);\x20border:\x201px\x20solid\x20var(--border-color);\x20border-radius:\x2010px;\x20box-shadow:\x200\x2014px\x2030px\x20rgba(0,0,0,0.2);\x20padding:\x2010px;\x20text-align:\x20left;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-title\x20{\x20font-size:\x208.5px;\x20font-weight:\x20800;\x20color:\x20var(--text-label);\x20text-transform:\x20uppercase;\x20letter-spacing:\x200.5px;\x20margin-bottom:\x206px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-row\x20{\x20display:\x20flex;\x20align-items:\x20center;\x20gap:\x207px;\x20font-size:\x2010.5px;\x20font-weight:\x20600;\x20color:\x20var(--text-primary);\x20padding:\x205px\x204px;\x20border-radius:\x206px;\x20cursor:\x20pointer;\x20letter-spacing:\x20normal;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-row:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-row\x20input\x20{\x20width:\x2013px;\x20height:\x2013px;\x20cursor:\x20pointer;\x20margin:\x200;\x20flex-shrink:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-actions\x20{\x20display:\x20flex;\x20gap:\x206px;\x20margin-top:\x206px;\x20padding-top:\x206px;\x20border-top:\x201px\x20solid\x20var(--border-color);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-actions\x20button\x20{\x20flex:\x201;\x20font-size:\x2010px;\x20font-weight:\x20700;\x20padding:\x205px;\x20border:\x20none;\x20border-radius:\x206px;\x20background:\x20var(--btn-neutral-bg);\x20color:\x20var(--btn-neutral-text);\x20cursor:\x20pointer;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-actions\x20button:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20color:\x20var(--text-primary);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-list\x20{\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x209px;\x20padding:\x2010px;\x20max-height:\x20420px;\x20overflow-y:\x20auto;\x20position:\x20relative;\x20z-index:\x202;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-list::-webkit-scrollbar\x20{\x20width:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-list::-webkit-scrollbar-thumb\x20{\x20background:\x20var(--border-color);\x20border-radius:\x202px;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Card\x20gộp\x20nhóm:\x20mỗi\x20hàng\x20là\x201\x20box\x20độc\x20lập,\x20tự\x20có\x20màu\x20nền\x20riêng\x20(không\x20bọc\x20chung\x201\x20khối\x20overflow:hidden\x20để\x20tránh\x20lỗi\x20co\x20rúm)\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-group\x20{\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-group-framed\x20{\x20border:\x201.5px\x20solid\x20var(--box-accent,\x20var(--border-color));\x20border-radius:\x2014px;\x20padding:\x206px;\x20gap:\x205px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-card-main\x20{\x20display:\x20flex;\x20align-items:\x20flex-start;\x20gap:\x2010px;\x20padding:\x2010px\x2012px;\x20min-height:\x2040px;\x20border-radius:\x2010px;\x20border-left:\x204px\x20solid\x20var(--box-accent,\x20transparent);\x20background:\x20var(--box-bg,\x20var(--bg-box));\x20color:\x20var(--box-color,\x20var(--text-primary));\x20box-shadow:\x200\x202px\x208px\x20rgba(9,\x2030,\x2066,\x200.10);\x20cursor:\x20pointer;\x20transition:\x20transform\x200.2s\x20ease,\x20box-shadow\x200.2s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-card-main:hover\x20{\x20transform:\x20translateY(-1px);\x20box-shadow:\x200\x205px\x2014px\x20rgba(9,\x2030,\x2066,\x200.16);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-time\x20{\x20display:\x20flex;\x20flex-direction:\x20column;\x20align-items:\x20center;\x20justify-content:\x20center;\x20min-width:\x2044px;\x20gap:\x202px;\x20padding-top:\x201px;\x20color:\x20var(--box-color,\x20var(--text-primary));\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-time-icon\x20{\x20font-size:\x2013px;\x20line-height:\x201;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-time-val\x20{\x20font-size:\x2011px;\x20font-weight:\x20800;\x20line-height:\x201.15;\x20white-space:\x20nowrap;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-info\x20{\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x203px;\x20flex:\x201;\x20min-width:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-key\x20{\x20font-size:\x2011.5px;\x20font-weight:\x20800;\x20white-space:\x20nowrap;\x20overflow:\x20hidden;\x20text-overflow:\x20ellipsis;\x20display:\x20flex;\x20align-items:\x20center;\x20gap:\x205px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-key\x20span\x20{\x20font-weight:\x20600;\x20opacity:\x200.75;\x20font-size:\x2010px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-assignee\x20{\x20font-size:\x2010.5px;\x20font-weight:\x20600;\x20opacity:\x200.9;\x20line-height:\x201.3;\x20white-space:\x20normal;\x20word-break:\x20break-word;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-operator\x20{\x20font-size:\x2010px;\x20font-weight:\x20700;\x20opacity:\x200.85;\x20white-space:\x20nowrap;\x20overflow:\x20hidden;\x20text-overflow:\x20ellipsis;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-empty\x20{\x20text-align:\x20center;\x20padding:\x2012px;\x20font-size:\x2010.5px;\x20color:\x20var(--text-label);\x20font-weight:\x20600;\x20line-height:\x201.4;\x20word-break:\x20break-word;\x20white-space:\x20normal;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x20SINGLE\x20ISSUE\x20BASE\x20PANEL\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel\x20{\x20width:\x20170px;\x20background:\x20var(--bg-panel);\x20border:\x201px\x20solid\x20var(--border-color);\x20border-radius:\x206px;\x20box-shadow:\x20var(--box-shadow);\x20font-family:\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif;\x20display:\x20flex;\x20flex-direction:\x20column;\x20overflow:\x20hidden;\x20transition:\x20width\x200.4s\x20cubic-bezier(0.16,\x201,\x200.3,\x201),\x20transform\x200.4s\x20cubic-bezier(0.16,\x201,\x200.3,\x201);\x20position:\x20relative;\x20z-index:\x2010;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20{\x20width:\x20220px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-container\x20{\x20padding-top:\x2012px;\x20padding-bottom:\x2010px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-track\x20{\x20height:\x2010px;\x20margin-top:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.marker-interval\x20{\x20height:\x2014px;\x20top:\x20-2px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-marker,\x20.panel.zoomed\x20.marker-deadline\x20{\x20height:\x2016px;\x20top:\x20-3px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.marker-label\x20{\x20display:\x20block;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-details\x20{\x20display:\x20flex;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20{\x20width:\x20auto;\x20min-width:\x2080px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20>\x20:not(.oslo-clock)\x20{\x20display:\x20none\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.oslo-clock\x20{\x20border-bottom:\x20none;\x20padding:\x206px\x2012px;\x20flex-direction:\x20row;\x20gap:\x208px;\x20align-items:\x20center;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.shift-text\x20{\x20gap:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.time-sub\x20{\x20display:\x20none;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-minimize\x20{\x20position:\x20absolute;\x20top:\x204px;\x20right:\x204px;\x20background:\x20none;\x20border:\x20none;\x20font-size:\x2010px;\x20font-weight:\x20bold;\x20color:\x20var(--text-label);\x20cursor:\x20pointer;\x20padding:\x202px\x206px;\x20border-radius:\x203px;\x20z-index:\x2020;\x20transition:\x20background\x200.2s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-minimize:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-settings\x20{\x20position:\x20absolute;\x20top:\x204px;\x20left:\x204px;\x20background:\x20none;\x20border:\x20none;\x20font-size:\x2011px;\x20cursor:\x20pointer;\x20padding:\x202px\x206px;\x20border-radius:\x203px;\x20z-index:\x2020;\x20transition:\x20background\x200.2s;\x20color:\x20var(--text-label);\x20filter:\x20grayscale(1);\x20opacity:\x200.7;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-settings:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20filter:\x20grayscale(0);\x20opacity:\x201;}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.oslo-clock\x20{\x20position:\x20relative;\x20text-align:\x20center;\x20padding:\x208px\x200\x206px\x200;\x20background:\x20var(--header-bg);\x20color:\x20var(--text-primary);\x20border-bottom:\x201px\x20solid\x20var(--border-color);\x20overflow:\x20hidden;\x20display:\x20flex;\x20flex-direction:\x20column;\x20justify-content:\x20center;\x20line-height:\x201;\x20transition:\x20all\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.norway-flag\x20{\x20display:\x20inline-block;\x20width:\x2013px;\x20height:\x209.5px;\x20background:\x20url(\x22data:image/svg+xml;utf8,<svg\x20xmlns=\x27http://www.w3.org/2000/svg\x27\x20viewBox=\x270\x200\x2022\x2016\x27><rect\x20width=\x2722\x27\x20height=\x2716\x27\x20fill=\x27%23ba0c2f\x27/><g\x20fill=\x27%23fff\x27><rect\x20width=\x274\x27\x20height=\x2716\x27\x20x=\x276\x27/><rect\x20width=\x2722\x27\x20height=\x274\x27\x20y=\x276\x27/></g><g\x20fill=\x27%2300205b\x27><rect\x20width=\x272\x27\x20height=\x2716\x27\x20x=\x277\x27/><rect\x20width=\x2722\x27\x20height=\x272\x27\x20y=\x277\x27/></g></svg>\x22)\x20no-repeat\x20center/contain;\x20vertical-align:\x20-1px;\x20margin-right:\x203px;\x20border-radius:\x201px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.shift-fill\x20{\x20position:\x20absolute;\x20bottom:\x200;\x20left:\x200;\x20height:\x202px;\x20background:\x20rgba(34,\x20160,\x20107,\x200.5);\x20width:\x200%;\x20z-index:\x201;\x20transition:\x20width\x201s\x20linear,\x20background\x200.5s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.shift-text\x20{\x20position:\x20relative;\x20z-index:\x202;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x205px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.time-main\x20{\x20font-size:\x2010.5px;\x20font-weight:\x20800;\x20letter-spacing:\x200.5px;\x20display:\x20flex;\x20align-items:\x20center;\x20justify-content:\x20center;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.time-sub\x20{\x20font-size:\x209.5px;\x20font-weight:\x20600;\x20opacity:\x200.85;\x20letter-spacing:\x200px;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.info-zone\x20{\x20padding:\x208px\x208px\x204px\x208px;\x20display:\x20flex;\x20flex-direction:\x20row;\x20gap:\x206px;\x20align-items:\x20stretch;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.stat-left\x20{\x20flex:\x206.5;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x204px;\x20min-width:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.stat-right\x20{\x20flex:\x203.5;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x204px;\x20min-width:\x200;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.label\x20{\x20font-size:\x208px;\x20color:\x20var(--text-label);\x20font-weight:\x20800;\x20text-transform:\x20uppercase;\x20margin-bottom:\x200px;\x20letter-spacing:\x200.2px;\x20white-space:\x20nowrap;\x20overflow:\x20visible;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box\x20{\x20background:\x20var(--box-bg,\x20var(--bg-box));\x20color:\x20var(--box-color,\x20var(--text-primary));\x20font-size:\x2012px;\x20font-weight:\x20800;\x20padding:\x206px\x208px;\x20border-radius:\x204px;\x20text-align:\x20left;\x20white-space:\x20nowrap;\x20display:\x20flex;\x20align-items:\x20center;\x20box-sizing:\x20border-box;\x20justify-content:\x20flex-start;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box-gap\x20{\x20font-size:\x2011.5px;\x20font-weight:\x20700;\x20cursor:\x20pointer;\x20opacity:\x200.5;\x20transition:\x20all\x200.2s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box-gap.active-val\x20{\x20opacity:\x201;\x20font-weight:\x20800;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-container\x20{\x20padding:\x204px\x208px\x2010px\x208px;\x20background:\x20var(--bg-panel);\x20display:\x20block;\x20border-bottom:\x201px\x20solid\x20transparent;\x20transition:\x20padding\x200.3s,\x20background\x200.2s;\x20cursor:\x20pointer;\x20user-select:\x20none;\x20-webkit-user-select:\x20none;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-container:hover\x20{\x20background:\x20var(--bg-action);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-track\x20{\x20height:\x206px;\x20background:\x20var(--track-bg);\x20border-radius:\x203px;\x20position:\x20relative;\x20overflow:\x20visible;\x20margin-top:\x208px;\x20transition:\x20margin\x200.3s,\x20height\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-track:first-child\x20{\x20margin-top:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-fill\x20{\x20background:\x20var(--box-bg,\x20#22A06B);\x20height:\x20100%;\x20width:\x200%;\x20border-radius:\x203px;\x20transition:\x20width\x200.6s\x20cubic-bezier(0.16,\x201,\x200.3,\x201),\x20background-color\x200.4s\x20ease;\x20position:\x20relative;\x20z-index:\x201;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.progress-fill\x20{\x20background:\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2085%,\x20transparent)\x20!important;\x20box-shadow:\x200\x200\x208px\x20var(--box-bg),\x20inset\x200\x201px\x201px\x20rgba(255,255,255,0.5);\x20border-radius:\x204px;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-interval\x20{\x20position:\x20absolute;\x20top:\x20-2px;\x20height:\x2010px;\x20width:\x202px;\x20background:\x20var(--interval-color);\x20z-index:\x203;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-marker\x20{\x20position:\x20absolute;\x20top:\x20-3px;\x20height:\x2012px;\x20width:\x202.5px;\x20background:\x20var(--marker-color);\x20display:\x20none;\x20z-index:\x205;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-deadline\x20{\x20position:\x20absolute;\x20top:\x20-3px;\x20height:\x2012px;\x20width:\x202.5px;\x20background:\x20#DE350B;\x20display:\x20none;\x20z-index:\x205;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-yellow\x20{\x20position:\x20absolute;\x20top:\x200;\x20height:\x20100%;\x20width:\x202.5px;\x20background:\x20#FFC400;\x20display:\x20none;\x20z-index:\x204;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-red-warn\x20{\x20position:\x20absolute;\x20top:\x200;\x20height:\x20100%;\x20width:\x202.5px;\x20background:\x20rgba(222,\x2053,\x2011,\x200.6);\x20display:\x20none;\x20z-index:\x204;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-label\x20{\x20position:\x20absolute;\x20font-size:\x208.5px;\x20font-weight:\x20700;\x20display:\x20none;\x20white-space:\x20nowrap;\x20background:\x20var(--bg-panel);\x20padding:\x201px\x203px;\x20border-radius:\x202px;\x20z-index:\x2010;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-marker\x20.marker-label\x20{\x20top:\x20-14px;\x20left:\x2050%;\x20transform:\x20translateX(-50%);\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-deadline\x20.marker-label\x20{\x20top:\x2018px;\x20left:\x20auto;\x20right:\x200;\x20transform:\x20none;\x20color:\x20#DE350B;\x20padding-right:\x200;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-details\x20{\x20display:\x20none;\x20flex-direction:\x20column;\x20font-size:\x2010.5px;\x20margin-top:\x2012px;\x20gap:\x204px;\x20font-weight:\x20600;\x20padding:\x206px;\x20background:\x20var(--bg-box);\x20border-radius:\x204px;\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.det-row\x20{\x20display:\x20flex;\x20justify-content:\x20space-between;\x20align-items:\x20center;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.action-zone\x20{\x20padding:\x208px;\x20background:\x20var(--bg-action);\x20display:\x20flex;\x20gap:\x204px;\x20border-top:\x201px\x20solid\x20var(--border-color);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-tool\x20{\x20flex:\x201;\x20height:\x2028px;\x20border:\x20none;\x20border-radius:\x204px;\x20font-weight:\x20700;\x20font-size:\x2012.5px;\x20cursor:\x20pointer;\x20display:\x20flex;\x20align-items:\x20center;\x20justify-content:\x20center;\x20background:\x20var(--btn-neutral-bg);\x20color:\x20var(--btn-neutral-text);\x20transition:\x20all\x200.2s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-tool:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20color:\x20var(--text-primary);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x20FARM\x20VIEW\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-box\x20{\x20display:\x20none;\x20padding:\x202px\x208px\x206px\x208px;\x20position:\x20relative;\x20z-index:\x202;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.farm-view\x20.farm-box\x20{\x20display:\x20block;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.farm-view\x20.progress-container\x20{\x20display:\x20none\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-garden\x20{\x20position:\x20relative;\x20border-radius:\x208px\x208px\x200\x200;\x20overflow:\x20hidden;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-land\x20{\x20position:\x20relative;\x20height:\x205px;\x20background:\x20#8a5a36;\x20border-radius:\x200\x200\x206px\x206px;\x20overflow:\x20hidden;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-water\x20{\x20position:\x20absolute;\x20top:\x200;\x20bottom:\x200;\x20left:\x200;\x20transition:\x20width\x200.6s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-flag\x20{\x20position:\x20absolute;\x20top:\x200;\x20bottom:\x200;\x20width:\x202px;\x20margin-left:\x20-1px;\x20background:\x20#ffffff;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-info\x20{\x20position:\x20relative;\x20height:\x2013px;\x20margin-top:\x202px;\x20font-size:\x209px;\x20font-weight:\x20700;\x20line-height:\x2013px;\x20font-variant-numeric:\x20tabular-nums;\x20white-space:\x20nowrap;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-target\x20{\x20position:\x20absolute;\x20top:\x200;\x20transform:\x20translateX(-50%);\x20color:\x20var(--text-label);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-deadline\x20{\x20position:\x20absolute;\x20top:\x200;\x20right:\x200;\x20color:\x20#DE350B;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-hoe\x20{\x20transform-origin:\x202px\x20-13px;\x20animation:\x20farm-hoe\x201s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-dirt\x20{\x20animation:\x20farm-dirt\x201s\x20ease-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-drop\x20{\x20animation:\x20farm-drop\x200.9s\x20linear\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-truck\x20{\x20animation:\x20farm-truck\x200.5s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-hoe\x20{\x200%,\x20100%\x20{\x20transform:\x20rotate(-25deg);\x20}\x2050%\x20{\x20transform:\x20rotate(15deg);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-dirt\x20{\x20from\x20{\x20transform:\x20translate(0,\x200);\x20opacity:\x201;\x20}\x20to\x20{\x20transform:\x20translate(4px,\x20-8px);\x20opacity:\x200;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-drop\x20{\x20from\x20{\x20transform:\x20translate(0,\x200);\x20opacity:\x201;\x20}\x20to\x20{\x20transform:\x20translate(3px,\x209px);\x20opacity:\x200;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-truck\x20{\x20from\x20{\x20transform:\x20translateY(0);\x20}\x20to\x20{\x20transform:\x20translateY(-0.8px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-sway\x20{\x20transform-origin:\x2054px\x20108px;\x20animation:\x20farm-sway\x203s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-spark\x20{\x20animation:\x20farm-spark\x201.2s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-fly\x20{\x20animation:\x20farm-fly\x209s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-wing\x20{\x20animation:\x20farm-spark\x200.35s\x20linear\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-fall\x20{\x20animation:\x20farm-fall\x203.2s\x20linear\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-cloud\x20{\x20animation:\x20farm-cloud\x2014s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-sway\x20{\x200%,\x20100%\x20{\x20transform:\x20rotate(-4deg);\x20}\x2050%\x20{\x20transform:\x20rotate(4deg);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-spark\x20{\x200%,\x20100%\x20{\x20opacity:\x200.2;\x20}\x2050%\x20{\x20opacity:\x201;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-fly\x20{\x200%\x20{\x20transform:\x20translate(0,\x200);\x20}\x2033%\x20{\x20transform:\x20translate(40px,\x20-10px);\x20}\x2066%\x20{\x20transform:\x20translate(75px,\x206px);\x20}\x20100%\x20{\x20transform:\x20translate(115px,\x20-6px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-fall\x20{\x200%\x20{\x20transform:\x20translate(0,\x200);\x20opacity:\x201;\x20}\x20100%\x20{\x20transform:\x20translate(6px,\x2024px);\x20opacity:\x200;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-cloud\x20{\x20from\x20{\x20transform:\x20translateX(0);\x20}\x20to\x20{\x20transform:\x20translateX(60px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-wind\x20{\x20transform-origin:\x2054px\x20108px;\x20animation:\x20farm-wind\x205s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-fun\x20{\x20position:\x20absolute;\x20left:\x200;\x20top:\x200;\x20width:\x20100%;\x20height:\x20100%;\x20pointer-events:\x20none;\x20overflow:\x20hidden;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-fun\x20.water-btn,\x20.farm-fun\x20.pet-turn,\x20.farm-fun\x20.bug-wrap\x20{\x20pointer-events:\x20auto;\x20cursor:\x20pointer;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-plant\x20{\x20cursor:\x20pointer;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-shake\x20{\x20animation:\x20farm-shake\x200.8s\x20ease-in-out;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-pop\x20{\x20animation:\x20farm-pop\x200.8s\x20ease-out;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.fx-cloud\x20{\x20animation:\x20fx-cloud\x203s\x20linear\x20forwards;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.fx-rain\x20{\x20opacity:\x200;\x20animation:\x20fx-rain\x200.7s\x20linear\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.fx-rise\x20{\x20opacity:\x200;\x20animation:\x20fx-rise\x201.4s\x20ease-out\x20forwards;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.fx-drop\x20{\x20animation:\x20fx-drop\x200.9s\x20cubic-bezier(0.5,\x200,\x201,\x200.6)\x20forwards;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.fx-wiggle\x20{\x20animation:\x20fx-wiggle\x200.6s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.pet-move\x20.pet-leg\x20{\x20animation:\x20pet-leg\x200.7s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.pet-tail\x20{\x20transform-box:\x20fill-box;\x20transform-origin:\x20bottom\x20right;\x20animation:\x20pet-leg\x201.2s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-fun\x20.pose-walk,\x20.farm-fun\x20.pose-sit,\x20.farm-fun\x20.pose-sleep,\x20.farm-fun\x20.pet-ball\x20{\x20display:\x20none;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-fun[data-pose=\x22walk\x22]\x20.pose-walk,\x20.farm-fun[data-pose=\x22sit\x22]\x20.pose-sit,\x20.farm-fun[data-pose=\x22play\x22]\x20.pose-sit,\x20.farm-fun[data-pose=\x22sleep\x22]\x20.pose-sleep,\x20.farm-fun[data-pose=\x22play\x22]\x20.pet-ball\x20{\x20display:\x20inline;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.pet-wing\x20{\x20transform-box:\x20fill-box;\x20transform-origin:\x20bottom;\x20animation:\x20farm-flap\x200.35s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.pet-ball\x20{\x20animation:\x20pet-ball\x201.6s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20pet-ball\x20{\x200%,\x20100%\x20{\x20transform:\x20translate(0,\x200);\x20}\x2030%\x20{\x20transform:\x20translate(5px,\x20-7px);\x20}\x2060%\x20{\x20transform:\x20translate(8px,\x200);\x20}\x2080%\x20{\x20transform:\x20translate(3px,\x20-1px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.pet-jump\x20{\x20animation:\x20pet-jump\x200.6s\x20ease-out\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-shake\x20{\x200%,\x20100%\x20{\x20transform:\x20rotate(0);\x20}\x2020%\x20{\x20transform:\x20rotate(-9deg);\x20}\x2040%\x20{\x20transform:\x20rotate(8deg);\x20}\x2060%\x20{\x20transform:\x20rotate(-6deg);\x20}\x2080%\x20{\x20transform:\x20rotate(3deg);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-pop\x20{\x2040%\x20{\x20transform:\x20scale(1.12);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20fx-cloud\x20{\x20from\x20{\x20transform:\x20translateX(-10px);\x20}\x20to\x20{\x20transform:\x20translateX(170px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20fx-rain\x20{\x20from\x20{\x20transform:\x20translateY(0);\x20opacity:\x201;\x20}\x20to\x20{\x20transform:\x20translateY(28px);\x20opacity:\x200.3;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20fx-rise\x20{\x200%\x20{\x20opacity:\x200;\x20transform:\x20translateY(4px);\x20}\x2030%\x20{\x20opacity:\x201;\x20}\x20100%\x20{\x20opacity:\x200;\x20transform:\x20translateY(-12px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20fx-drop\x20{\x2070%\x20{\x20transform:\x20translateY(22px);\x20opacity:\x201;\x20}\x2085%\x20{\x20transform:\x20translateY(19px);\x20}\x20100%\x20{\x20transform:\x20translateY(22px);\x20opacity:\x200;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20fx-wiggle\x20{\x20from\x20{\x20transform:\x20translateX(-2px);\x20}\x20to\x20{\x20transform:\x20translateX(2px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20pet-leg\x20{\x20from\x20{\x20transform:\x20rotate(-12deg);\x20}\x20to\x20{\x20transform:\x20rotate(14deg);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20pet-jump\x20{\x2050%\x20{\x20transform:\x20translateY(-10px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-cheer\x20{\x20animation:\x20farm-cheer\x200.6s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-cheer\x20{\x20from\x20{\x20transform:\x20translateY(0);\x20}\x20to\x20{\x20transform:\x20translateY(-3px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-walk\x20{\x20animation:\x20farm-walk\x206s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-drive\x20{\x20animation:\x20farm-walk\x208s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-bird\x20{\x20animation:\x20farm-bird\x2011s\x20linear\x20infinite\x20backwards;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-flap\x20{\x20transform-box:\x20fill-box;\x20transform-origin:\x20center;\x20animation:\x20farm-flap\x200.4s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-wind\x20{\x200%,\x2055%,\x20100%\x20{\x20transform:\x20skewX(0deg);\x20}\x2065%\x20{\x20transform:\x20skewX(-9deg);\x20}\x2075%\x20{\x20transform:\x20skewX(3deg);\x20}\x2085%\x20{\x20transform:\x20skewX(-4deg);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-walk\x20{\x200%,\x20100%\x20{\x20transform:\x20translateX(0);\x20}\x2045%,\x2055%\x20{\x20transform:\x20translateX(-20px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-bird\x20{\x20from\x20{\x20transform:\x20translateX(-10px);\x20}\x20to\x20{\x20transform:\x20translateX(185px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-flap\x20{\x20from\x20{\x20transform:\x20scaleY(1);\x20}\x20to\x20{\x20transform:\x20scaleY(0.2);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-box[data-motion=\x22off\x22]\x20*:not(.farm-fx):not(.farm-shake):not(.farm-pop)\x20{\x20animation:\x20none\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-box[data-motion=\x22off\x22]\x20.farm-fall\x20{\x20display:\x20none;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x20FLOATING\x20SETTINGS\x20POP-UP\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-popup\x20{\x20display:\x20none;\x20position:\x20absolute;\x20bottom:\x20calc(100%\x20+\x2014px);\x20width:\x20220px;\x20z-index:\x20999999;\x20font-family:\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content\x20{\x20background:\x20var(--bg-panel);\x20padding:\x2014px;\x20border-radius:\x2012px;\x20box-sizing:\x20border-box;\x20width:\x20100%;\x20max-height:\x2080vh;\x20overflow-y:\x20auto;\x20box-shadow:\x200\x2016px\x2040px\x20rgba(0,0,0,0.25);\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x2012px;\x20border:\x201px\x20solid\x20var(--border-color);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.setting-title\x20{\x20font-size:\x208.5px;\x20font-weight:\x20800;\x20color:\x20var(--text-label);\x20display:\x20block;\x20margin-bottom:\x204px;\x20text-transform:\x20uppercase;\x20letter-spacing:\x200.5px;\x20opacity:\x200.9;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content\x20select\x20{\x20width:\x20100%;\x20padding:\x205px;\x20font-size:\x2011px;\x20border-radius:\x206px;\x20border:\x201px\x20solid\x20var(--border-color);\x20background:\x20var(--bg-box);\x20color:\x20var(--text-primary);\x20cursor:\x20pointer;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content\x20select:focus\x20{\x20outline:\x20none;\x20border-color:\x20#0C66E4;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-save-cfg\x20{\x20padding:\x207px;\x20background:\x20#0C66E4;\x20color:\x20white;\x20border:\x20none;\x20border-radius:\x206px;\x20font-weight:\x20bold;\x20cursor:\x20pointer;\x20font-size:\x2011px;\x20transition:\x20background\x200.2s;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-save-cfg:hover\x20{\x20background:\x20#0052CC;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-cancel-cfg\x20{\x20padding:\x207px;\x20background:\x20var(--btn-neutral-bg);\x20color:\x20var(--text-primary);\x20border:\x20none;\x20border-radius:\x206px;\x20font-weight:\x20bold;\x20cursor:\x20pointer;\x20font-size:\x2011px;\x20transition:\x20background\x200.2s;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-cancel-cfg:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content::-webkit-scrollbar\x20{\x20width:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content::-webkit-scrollbar-thumb\x20{\x20background:\x20var(--border-color);\x20border-radius:\x202px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20';
        _0x5c8873[_0x428c90(0x3ee)](_0x474b15);
        const _0x803fd0 = document['createElement'](_0x428c90(0x2e0));
        _0x803fd0[_0x428c90(0x322)] = _0x428c90(0x365);
        _0x803fd0['id'] = _0x428c90(0x21d);
        const _0x366f6d = document[_0x428c90(0x421)](_0x428c90(0x2e0));
        _0x366f6d[_0x428c90(0x322)] = _0x428c90(0x3fd);
        const _0x22af4f = document[_0x428c90(0x421)](_0x428c90(0x254));
        _0x22af4f[_0x428c90(0x322)] = _0x428c90(0x26a);
        _0x22af4f[_0x428c90(0x399)] = '⚙️';
        _0x22af4f[_0x428c90(0x3bf)] = _0x428c90(0x2b7);
        _0x22af4f[_0x428c90(0x19a)](_0x428c90(0x2ab), _0x1d972c => {
            const _0x49f0a4 = _0x428c90;
            _0x1d972c['stopPropagation']();
            const _0xdde1af = _0x5c8873[_0x49f0a4(0x38f)]('mr-settings-popup');
            const _0x44cfad = _0x5c8873['getElementById']('mr-farm-popup');
            if (_0x44cfad)
                _0x44cfad[_0x49f0a4(0x208)][_0x49f0a4(0x1af)] = _0x49f0a4(0x445);
            const _0x20099d = _0x5c8873[_0x49f0a4(0x38f)](_0x49f0a4(0x2f5));
            if (_0x20099d)
                _0x20099d[_0x49f0a4(0x208)][_0x49f0a4(0x1af)] = _0x49f0a4(0x445);
            if (_0xdde1af) {
                _0xdde1af['style'][_0x49f0a4(0x1af)] = _0xdde1af[_0x49f0a4(0x208)]['display'] === _0x49f0a4(0x31a) ? 'none' : _0x49f0a4(0x31a);
                _0x5c8873[_0x49f0a4(0x38f)]('opt-pos')[_0x49f0a4(0x4c3)] = _0x40d147[_0x49f0a4(0x1d8)];
                _0x5c8873[_0x49f0a4(0x38f)](_0x49f0a4(0x302))[_0x49f0a4(0x4c3)] = _0x40d147[_0x49f0a4(0x444)][_0x49f0a4(0x1cd)]();
                _0x5c8873['getElementById'](_0x49f0a4(0x33c))[_0x49f0a4(0x4c3)] = _0x40d147['theme'] || _0x49f0a4(0x22d);
                _0x5c8873[_0x49f0a4(0x38f)](_0x49f0a4(0x166))[_0x49f0a4(0x456)] = !!_0x40d147[_0x49f0a4(0x3a4)];
            }
        });
        const _0x2af493 = document[_0x428c90(0x421)](_0x428c90(0x306));
        _0x2af493[_0x428c90(0x399)] = _0x428c90(0x1c8);
        const _0x187770 = document[_0x428c90(0x421)](_0x428c90(0x254));
        _0x187770[_0x428c90(0x322)] = _0x428c90(0x26a);
        _0x187770['id'] = _0x428c90(0x44d);
        _0x187770['title'] = _0x428c90(0x1e5);
        _0x187770[_0x428c90(0x2e4)] = _0x428c90(0x488);
        _0x187770['addEventListener'](_0x428c90(0x2ab), _0x4f4b42 => {
            const _0x4e3838 = _0x428c90;
            _0x4f4b42[_0x4e3838(0x1e8)]();
            const _0x1c2642 = _0x5c8873[_0x4e3838(0x38f)](_0x4e3838(0x189));
            if (_0x1c2642)
                _0x1c2642[_0x4e3838(0x208)][_0x4e3838(0x1af)] = _0x4e3838(0x445);
            const _0xd88233 = _0x5c8873['getElementById']('mr-filter-popup');
            if (_0xd88233)
                _0xd88233[_0x4e3838(0x208)][_0x4e3838(0x1af)] = _0xd88233[_0x4e3838(0x208)][_0x4e3838(0x1af)] === 'block' ? 'none' : 'block';
        });
        _0x366f6d[_0x428c90(0x3ee)](_0x22af4f);
        _0x366f6d[_0x428c90(0x3ee)](_0x2af493);
        _0x366f6d[_0x428c90(0x3ee)](_0x187770);
        const _0xae202d = document['createElement']('div');
        _0xae202d[_0x428c90(0x322)] = _0x428c90(0x1c5);
        _0xae202d['id'] = 'mr-filter-popup';
        _0xae202d[_0x428c90(0x2e4)] = _0x428c90(0x40f);
        _0xae202d[_0x428c90(0x19a)](_0x428c90(0x2ab), _0x4da865 => _0x4da865['stopPropagation']());
        _0xae202d[_0x428c90(0x27b)]('.filter-check')[_0x428c90(0x3c2)](_0x1c2092 => {
            _0x1c2092['addEventListener']('change', () => {
                const _0x17b844 = _0x3bc3;
                _0x3da519[_0x1c2092[_0x17b844(0x464)][_0x17b844(0x240)]] = _0x1c2092[_0x17b844(0x456)];
                _0x1fc0cd();
                _0x492fb3(Date['now']());
            });
        });
        _0xae202d['querySelector'](_0x428c90(0x389))[_0x428c90(0x19a)](_0x428c90(0x2ab), _0xb7814d => {
            const _0x438a8d = _0x428c90;
            _0xb7814d[_0x438a8d(0x1e8)]();
            Object[_0x438a8d(0x24f)](_0x3da519)[_0x438a8d(0x3c2)](_0x5dd7cf => _0x3da519[_0x5dd7cf] = !![]);
            _0xae202d[_0x438a8d(0x27b)](_0x438a8d(0x14c))['forEach'](_0x55c783 => {
                const _0x246cf5 = _0x438a8d;
                _0x55c783[_0x246cf5(0x456)] = !![];
            });
            _0x1fc0cd();
            _0x492fb3(Date['now']());
        });
        _0xae202d['querySelector'](_0x428c90(0x2fa))[_0x428c90(0x19a)]('click', _0x58a066 => {
            const _0x13993e = _0x428c90;
            _0x58a066[_0x13993e(0x1e8)]();
            Object[_0x13993e(0x24f)](_0x3da519)[_0x13993e(0x3c2)](_0x500897 => _0x3da519[_0x500897] = ![]);
            _0xae202d[_0x13993e(0x27b)](_0x13993e(0x14c))[_0x13993e(0x3c2)](_0x1dc802 => {
                _0x1dc802['checked'] = ![];
            });
            _0x1fc0cd();
            _0x492fb3(Date[_0x13993e(0x309)]());
        });
        _0x366f6d['appendChild'](_0xae202d);
        const _0x197709 = document['createElement'](_0x428c90(0x2e0));
        _0x197709[_0x428c90(0x322)] = _0x428c90(0x47a);
        _0x197709['id'] = _0x428c90(0x288);
        _0x803fd0['appendChild'](_0x366f6d);
        _0x803fd0[_0x428c90(0x3ee)](_0x197709);
        _0x5c8873[_0x428c90(0x3ee)](_0x803fd0);
        const _0x375633 = document[_0x428c90(0x421)](_0x428c90(0x2e0));
        _0x375633[_0x428c90(0x322)] = 'panel';
        if (_0x40d147[_0x428c90(0x3a4)])
            _0x375633[_0x428c90(0x2d0)][_0x428c90(0x441)]('zoomed');
        const _0xb8f808 = document['createElement']('div');
        _0xb8f808['id'] = _0x428c90(0x287);
        _0xb8f808[_0x428c90(0x322)] = _0x428c90(0x45f);
        const _0x16b925 = document[_0x428c90(0x421)](_0x428c90(0x254));
        _0x16b925[_0x428c90(0x322)] = _0x428c90(0x26a);
        _0x16b925[_0x428c90(0x399)] = '⚙️';
        _0x16b925[_0x428c90(0x3bf)] = _0x428c90(0x2b7);
        _0x16b925['addEventListener'](_0x428c90(0x2ab), _0x27ea29 => {
            const _0x300c51 = _0x428c90;
            _0x27ea29[_0x300c51(0x1e8)]();
            const _0x49209d = _0x5c8873['getElementById']('mr-settings-popup');
            if (_0x49209d) {
                _0x49209d['style'][_0x300c51(0x1af)] = _0x49209d[_0x300c51(0x208)][_0x300c51(0x1af)] === _0x300c51(0x31a) ? 'none' : _0x300c51(0x31a);
                _0x5c8873[_0x300c51(0x38f)](_0x300c51(0x38a))['value'] = _0x40d147['position'];
                _0x5c8873['getElementById'](_0x300c51(0x302))['value'] = _0x40d147['scale'][_0x300c51(0x1cd)]();
                _0x5c8873[_0x300c51(0x38f)](_0x300c51(0x33c))['value'] = _0x40d147[_0x300c51(0x461)] || 'default';
                _0x5c8873[_0x300c51(0x38f)](_0x300c51(0x166))['checked'] = !!_0x40d147[_0x300c51(0x3a4)];
            }
        });
        _0x16b925['addEventListener']('click', () => {
            const _0x4212af = _0x428c90;
            _0x5c8873[_0x4212af(0x38f)]('mr-farm-popup')[_0x4212af(0x208)][_0x4212af(0x1af)] = _0x4212af(0x445);
        });
        _0xb8f808['appendChild'](_0x16b925);
        const _0x3b273b = document[_0x428c90(0x421)](_0x428c90(0x254));
        _0x3b273b[_0x428c90(0x322)] = _0x428c90(0x26a);
        _0x3b273b[_0x428c90(0x208)]['left'] = _0x428c90(0x2f4);
        _0x3b273b['innerText'] = '🌱';
        _0x3b273b[_0x428c90(0x3bf)] = _0x428c90(0x2b1);
        _0x3b273b[_0x428c90(0x19a)]('click', _0x4d4b17 => {
            const _0x104769 = _0x428c90;
            _0x4d4b17[_0x104769(0x1e8)]();
            const _0x10e5ee = _0x5c8873[_0x104769(0x38f)](_0x104769(0x49d));
            _0x5c8873[_0x104769(0x38f)](_0x104769(0x189))[_0x104769(0x208)][_0x104769(0x1af)] = _0x104769(0x445);
            _0x10e5ee[_0x104769(0x208)]['display'] = _0x10e5ee[_0x104769(0x208)][_0x104769(0x1af)] === _0x104769(0x31a) ? _0x104769(0x445) : _0x104769(0x31a);
            _0x5c8873['getElementById'](_0x104769(0x434))[_0x104769(0x4c3)] = _0x40d147['view'] || _0x104769(0x364);
            _0x5c8873[_0x104769(0x38f)](_0x104769(0x448))[_0x104769(0x4c3)] = _0x40d147[_0x104769(0x19e)] || _0x104769(0x341);
            _0x5c8873[_0x104769(0x38f)](_0x104769(0x164))[_0x104769(0x4c3)] = _0x40d147[_0x104769(0x202)] || _0x104769(0x18e);
            _0x5c8873[_0x104769(0x38f)]('opt-fun')[_0x104769(0x4c3)] = _0x40d147[_0x104769(0x23a)] || 'on';
            _0x5c8873[_0x104769(0x38f)](_0x104769(0x16c))[_0x104769(0x4c3)] = _0x40d147[_0x104769(0x2e5)] || _0x104769(0x398);
        });
        _0xb8f808[_0x428c90(0x3ee)](_0x3b273b);
        const _0x1a38b4 = document[_0x428c90(0x421)](_0x428c90(0x254));
        _0x1a38b4[_0x428c90(0x322)] = _0x428c90(0x246);
        _0x1a38b4[_0x428c90(0x399)] = '—';
        _0x1a38b4['title'] = _0x428c90(0x20f);
        _0x1a38b4[_0x428c90(0x19a)]('click', _0x76d61 => {
            const _0x11c366 = _0x428c90;
            _0x76d61[_0x11c366(0x1e8)]();
            _0x375633['classList'][_0x11c366(0x493)](_0x11c366(0x350));
            _0x1a38b4['innerText'] = _0x375633[_0x11c366(0x2d0)][_0x11c366(0x245)](_0x11c366(0x350)) ? '🗖' : '—';
        });
        _0xb8f808[_0x428c90(0x3ee)](_0x1a38b4);
        _0xb8f808[_0x428c90(0x37d)](_0x428c90(0x31b), '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22shift-fill\x22\x20id=\x22mr-shift-fill\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22shift-text\x22\x20id=\x22mr-shift-text\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20--:--</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22time-sub\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20');
        _0x375633[_0x428c90(0x3ee)](_0xb8f808);
        const _0x3add6b = document[_0x428c90(0x421)](_0x428c90(0x2e0));
        _0x3add6b['className'] = _0x428c90(0x3a2);
        const _0x4fd47b = document[_0x428c90(0x421)](_0x428c90(0x2e0));
        _0x4fd47b[_0x428c90(0x322)] = _0x428c90(0x40e);
        _0x4fd47b['innerHTML'] = '<div\x20class=\x22label\x22\x20style=\x22text-align:\x20left;\x20padding-left:\x202px;\x22>TIME\x20LEFT</div>';
        const _0x53965c = document['createElement'](_0x428c90(0x2e0));
        _0x53965c['id'] = _0x428c90(0x228);
        _0x53965c[_0x428c90(0x322)] = _0x428c90(0x4a6);
        _0x53965c[_0x428c90(0x399)] = 'Loading...';
        _0x4fd47b['appendChild'](_0x53965c);
        _0x3add6b['appendChild'](_0x4fd47b);
        const _0x28fe7b = document[_0x428c90(0x421)](_0x428c90(0x2e0));
        _0x28fe7b[_0x428c90(0x322)] = 'stat-right';
        _0x28fe7b[_0x428c90(0x2e4)] = _0x428c90(0x3a6);
        const _0x1f53ba = document[_0x428c90(0x421)]('div');
        _0x1f53ba['id'] = _0x428c90(0x477);
        _0x1f53ba[_0x428c90(0x322)] = _0x428c90(0x15f);
        _0x1f53ba['title'] = 'Click\x20to\x20toggle';
        _0x1f53ba['innerText'] = '--';
        _0x1f53ba[_0x428c90(0x19a)](_0x428c90(0x2ab), _0x4760 => {
            const _0x408b70 = _0x428c90;
            _0x4760[_0x408b70(0x1e8)]();
            _0x1f53ba[_0x408b70(0x2d0)][_0x408b70(0x493)](_0x408b70(0x4ae));
        });
        _0x28fe7b[_0x428c90(0x3ee)](_0x1f53ba);
        _0x3add6b[_0x428c90(0x3ee)](_0x28fe7b);
        _0x375633[_0x428c90(0x3ee)](_0x3add6b);
        const _0x550fee = document[_0x428c90(0x421)](_0x428c90(0x2e0));
        _0x550fee[_0x428c90(0x322)] = 'progress-container';
        _0x550fee[_0x428c90(0x3bf)] = _0x40d147[_0x428c90(0x3a4)] ? _0x428c90(0x3c4) : _0x428c90(0x2f1);
        _0x550fee[_0x428c90(0x2e4)] = '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-track\x22\x20id=\x22track-1\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2016.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2033.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2050.000%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2066.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2083.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-fill\x22\x20id=\x22mr-fill-1\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-track\x22\x20id=\x22track-2\x22\x20style=\x22display:none;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2016.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2033.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2050.000%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2066.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2083.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-fill\x22\x20id=\x22mr-fill-2\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-marker\x22\x20id=\x22mr-marker-target\x22><div\x20class=\x22marker-label\x22\x20id=\x22lbl-target\x22>--:--</div></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-deadline\x22\x20id=\x22mr-marker-deadline\x22><div\x20class=\x22marker-label\x22\x20id=\x22lbl-deadline\x22>--:--</div></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-yellow\x22\x20id=\x22mr-marker-yellow\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-red-warn\x22\x20id=\x22mr-marker-red-warn\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-details\x22\x20id=\x22mr-progress-details\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22det-row\x22\x20style=\x22color:\x20#FF991F;\x22><span>🎯\x20To\x20Target:</span>\x20<span\x20id=\x22det-target\x22>--</span></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22det-row\x22\x20style=\x22color:\x20#DE350B;\x22><span>🚨\x20To\x20Deadline:</span>\x20<span\x20id=\x22det-deadline\x22>--</span></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20';
        const _0x3d3945 = (_0x2b6a62 = ![]) => {
            const _0x1276b6 = _0x428c90;
            if (_0x40d147['alwaysExpand'])
                return;
            if (_0x2b6a62 || _0x375633['classList']['contains'](_0x1276b6(0x1d7))) {
                _0x375633[_0x1276b6(0x2d0)][_0x1276b6(0x2fe)](_0x1276b6(0x1d7));
                if (_0x149597) {
                    clearTimeout(_0x149597);
                    _0x149597 = null;
                }
            } else {
                _0x375633[_0x1276b6(0x2d0)][_0x1276b6(0x441)](_0x1276b6(0x1d7));
                if (_0x149597)
                    clearTimeout(_0x149597);
                _0x149597 = setTimeout(() => {
                    _0x3d3945(!![]);
                }, 0x1b58);
            }
        };
        _0x550fee['addEventListener'](_0x428c90(0x2ab), _0x264427 => {
            const _0x5ae5ce = _0x428c90;
            _0x264427[_0x5ae5ce(0x1e8)]();
            _0x3d3945();
        });
        _0x375633[_0x428c90(0x3ee)](_0x550fee);
        const _0x8006cb = document[_0x428c90(0x421)]('div');
        _0x8006cb[_0x428c90(0x322)] = _0x428c90(0x2e2);
        _0x8006cb['id'] = _0x428c90(0x1cb);
        _0x8006cb['addEventListener'](_0x428c90(0x2ab), _0x178ff1 => {
            const _0x7f501c = _0x428c90;
            const _0x1bc46c = _0x178ff1['target'][_0x7f501c(0x290)] && _0x178ff1['target'][_0x7f501c(0x290)](_0x7f501c(0x47b));
            if (_0x1bc46c && _0x40d147[_0x7f501c(0x23a)] !== _0x7f501c(0x378)) {
                _0x178ff1[_0x7f501c(0x1e8)]();
                _0x29a2de(_0x1bc46c);
            }
        });
        _0x375633[_0x428c90(0x3ee)](_0x8006cb);
        const _0x53a1e2 = document[_0x428c90(0x421)](_0x428c90(0x2e0));
        _0x53a1e2[_0x428c90(0x322)] = _0x428c90(0x303);
        const _0xcc6e8d = _0x369391('U', _0x428c90(0x466), () => _0xdbab82(_0x428c90(0x162), ![]), () => _0x1cb47f(_0x428c90(0x162), ![]), () => _0xdbab82('U:\x5cDelivery\x5cImage\x20Desk\x20Dropbox\x5cImageDesk\x20Delivery', !![]));
        const _0x3d1cf3 = _0x369391('Z', _0x428c90(0x466), () => _0xdbab82(_0x428c90(0x486), ![]), () => _0x1cb47f(_0x428c90(0x486), ![]), () => _0xdbab82('Z:\x5c01.Ursin\x20Photo', !![]));
        const _0x3af269 = _0x369391('S', _0x428c90(0x1b2), _0x99ec9d, _0x1cc3fc);
        _0x53a1e2[_0x428c90(0x3ee)](_0xcc6e8d);
        _0x53a1e2[_0x428c90(0x3ee)](_0x3d1cf3);
        _0x53a1e2[_0x428c90(0x3ee)](_0x3af269);
        _0x375633[_0x428c90(0x3ee)](_0x53a1e2);
        const _0xc2de36 = document[_0x428c90(0x421)](_0x428c90(0x2e0));
        _0xc2de36[_0x428c90(0x322)] = 'settings-popup';
        _0xc2de36['id'] = _0x428c90(0x189);
        _0xc2de36[_0x428c90(0x2e4)] = _0x428c90(0x24e);
        _0x5c8873['appendChild'](_0xc2de36);
        const _0x3ab3db = document[_0x428c90(0x421)]('div');
        _0x3ab3db[_0x428c90(0x322)] = _0x428c90(0x4c4);
        _0x3ab3db['id'] = _0x428c90(0x49d);
        _0x3ab3db[_0x428c90(0x2e4)] = '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22settings-content\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Timeline\x20View:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-view\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22bar\x22>Progress\x20Bar\x20(Default)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22farm\x22>Farm\x20Game</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Cây\x20trồng\x20(Farm\x20Game):</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-crop\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22sunflower\x22>🌻\x20Hướng\x20dương\x20(Mặc\x20định)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22rice\x22>🌾\x20Lúa</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22tomato\x22>🍅\x20Cà\x20chua</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22apple\x22>🍎\x20Táo</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22corn\x22>🌽\x20Ngô</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22strawberry\x22>🍓\x20Dâu\x20tây</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22banana\x22>🍌\x20Chuối</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22coffee\x22>☕\x20Cà\x20phê</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22sakura\x22>🌸\x20Hoa\x20anh\x20đào</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Chuyển\x20động\x20(Farm\x20Game):</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-motion\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22off\x22>Tắt</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22gentle\x22>Nhẹ\x20(Mặc\x20định)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22lively\x22>Sinh\x20động</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Trò\x20vui\x20(tưới,\x20rung\x20cây,\x20bắt\x20sâu):</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-fun\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22on\x22>Bật\x20(Mặc\x20định)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22off\x22>Tắt</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Vật\x20nuôi:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-pet\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20'['concat'](Object[_0x428c90(0x1bc)](_0x45e546)[_0x428c90(0x383)](([_0x1fa4b6, _0x14fa02]) => '<option\x20value=\x22'[_0x428c90(0x42a)](_0x1fa4b6, '\x22>')[_0x428c90(0x42a)](_0x14fa02, '</option>'))[_0x428c90(0x432)](''), _0x428c90(0x153));
        _0x3ab3db['addEventListener'](_0x428c90(0x2ab), _0x4843b6 => _0x4843b6[_0x428c90(0x1e8)]());
        _0x3ab3db[_0x428c90(0x208)][_0x428c90(0x291)] = _0x40d147[_0x428c90(0x1d8)] === _0x428c90(0x291) ? '0' : 'auto';
        _0x3ab3db[_0x428c90(0x208)][_0x428c90(0x2cb)] = _0x40d147['position'] === _0x428c90(0x291) ? _0x428c90(0x496) : '0';
        _0x5c8873[_0x428c90(0x3ee)](_0x3ab3db);
        _0x5c8873['appendChild'](_0x375633);
        if (_0x40d147[_0x428c90(0x1d8)] === 'left') {
            _0xc2de36['style'][_0x428c90(0x2cb)] = _0x428c90(0x496);
            _0xc2de36[_0x428c90(0x208)]['left'] = '0';
        } else {
            _0xc2de36['style'][_0x428c90(0x291)] = _0x428c90(0x496);
            _0xc2de36[_0x428c90(0x208)]['right'] = '0';
        }
        _0x5c8873[_0x428c90(0x38f)]('btn-save-cfg')[_0x428c90(0x19a)](_0x428c90(0x2ab), _0x12c360 => {
            const _0x34c5e4 = _0x428c90;
            _0x12c360[_0x34c5e4(0x1e8)]();
            const _0x2fce04 = _0x5c8873[_0x34c5e4(0x38f)](_0x34c5e4(0x38a))[_0x34c5e4(0x4c3)];
            const _0x4fe467 = parseFloat(_0x5c8873['getElementById'](_0x34c5e4(0x302))[_0x34c5e4(0x4c3)]);
            const _0x47f4cd = _0x5c8873[_0x34c5e4(0x38f)](_0x34c5e4(0x166))[_0x34c5e4(0x456)];
            const _0x3f2a15 = _0x5c8873['getElementById'](_0x34c5e4(0x33c))[_0x34c5e4(0x4c3)];
            _0x5c8873['getElementById']('mr-settings-popup')[_0x34c5e4(0x208)][_0x34c5e4(0x1af)] = _0x34c5e4(0x445);
            _0x38e706({
                'position': _0x2fce04,
                'scale': _0x4fe467,
                'alwaysExpand': _0x47f4cd,
                'theme': _0x3f2a15
            });
        });
        _0x5c8873[_0x428c90(0x38f)]('btn-save-farm')[_0x428c90(0x19a)]('click', _0xad777a => {
            const _0x29feae = _0x428c90;
            _0xad777a[_0x29feae(0x1e8)]();
            _0x3ab3db[_0x29feae(0x208)]['display'] = 'none';
            _0x38e706({
                'view': _0x5c8873[_0x29feae(0x38f)](_0x29feae(0x434))[_0x29feae(0x4c3)],
                'crop': _0x5c8873[_0x29feae(0x38f)]('opt-crop')[_0x29feae(0x4c3)],
                'motion': _0x5c8873[_0x29feae(0x38f)]('opt-motion')[_0x29feae(0x4c3)],
                'fun': _0x5c8873[_0x29feae(0x38f)](_0x29feae(0x16e))[_0x29feae(0x4c3)],
                'pet': _0x5c8873[_0x29feae(0x38f)](_0x29feae(0x16c))[_0x29feae(0x4c3)]
            });
        });
        _0x5c8873['getElementById'](_0x428c90(0x362))[_0x428c90(0x19a)]('click', _0x538f21 => {
            const _0x4f6d79 = _0x428c90;
            _0x538f21[_0x4f6d79(0x1e8)]();
            _0x3ab3db['style']['display'] = _0x4f6d79(0x445);
        });
        _0x5c8873[_0x428c90(0x38f)](_0x428c90(0x1ac))['addEventListener'](_0x428c90(0x2ab), _0x43132c => {
            const _0x53a022 = _0x428c90;
            _0x43132c[_0x53a022(0x1e8)]();
            _0x5c8873[_0x53a022(0x38f)](_0x53a022(0x189))[_0x53a022(0x208)][_0x53a022(0x1af)] = _0x53a022(0x445);
        });
        _0x5c8873[_0x428c90(0x38f)](_0x428c90(0x407))[_0x428c90(0x19a)](_0x428c90(0x2ab), _0xb01357 => _0xb01357[_0x428c90(0x1e8)]());
    }
    function _0x369391(_0xbc4a1b, _0x5091f4, _0x78ae1e, _0x161cac, _0x4a359e = null) {
        const _0x24306a = _0x5d0482;
        const _0x353d7e = document[_0x24306a(0x421)](_0x24306a(0x254));
        _0x353d7e[_0x24306a(0x322)] = _0x24306a(0x1e2);
        _0x353d7e[_0x24306a(0x2e4)] = _0xbc4a1b;
        _0x353d7e['dataset'][_0x24306a(0x24c)] = _0xbc4a1b;
        _0x353d7e['title'] = ''[_0x24306a(0x42a)](_0x5091f4, _0x24306a(0x234))[_0x24306a(0x42a)](_0xbc4a1b, '\x20(nhấn\x202\x20lần\x20=\x20double-click)')[_0x24306a(0x42a)](_0x4a359e ? ',\x20Alt+Shift+'[_0x24306a(0x42a)](_0xbc4a1b, _0x24306a(0x152)) : '');
        let _0x33afcd = null;
        _0x353d7e['addEventListener'](_0x24306a(0x2ab), _0x530ec0 => {
            const _0x14a448 = _0x24306a;
            _0x530ec0[_0x14a448(0x1e8)]();
            _0x530ec0[_0x14a448(0x28d)]();
            if (_0x33afcd)
                clearTimeout(_0x33afcd);
            _0x33afcd = setTimeout(() => {
                _0x78ae1e();
            }, 0xfa);
        });
        _0x353d7e[_0x24306a(0x19a)](_0x24306a(0x452), _0xd0174d => {
            _0xd0174d['stopPropagation']();
            _0xd0174d['preventDefault']();
            if (_0x33afcd)
                clearTimeout(_0x33afcd);
            _0x161cac();
        });
        if (_0x4a359e) {
            _0x353d7e[_0x24306a(0x19a)]('contextmenu', _0x4caf35 => {
                const _0xc778a9 = _0x24306a;
                _0x4caf35[_0xc778a9(0x1e8)]();
                _0x4caf35[_0xc778a9(0x28d)]();
                _0x4a359e();
            });
        }
        return _0x353d7e;
    }
    function _0x5e4f70(_0x4597b5, _0x25f21c = ![]) {
        const _0xc9ddaa = _0x5d0482;
        if (!_0x268892)
            return null;
        let _0x14534c = [_0x4597b5];
        const _0x2ad250 = _0x435f80(_0x268892);
        _0x14534c[_0xc9ddaa(0x447)](_0x2ad250[_0xc9ddaa(0x437)]);
        _0x14534c[_0xc9ddaa(0x447)](_0x2ad250[_0xc9ddaa(0x1dd)]);
        _0x14534c[_0xc9ddaa(0x447)](_0x2ad250['day']);
        if (_0x4f072e)
            _0x14534c[_0xc9ddaa(0x447)](_0x4f072e);
        if (_0x4a0dc1 && !_0x25f21c)
            _0x14534c['push'](_0x4a0dc1);
        return _0x14534c[_0xc9ddaa(0x432)]('\x5c');
    }
    function _0xdbab82(_0x3cd09e, _0x3a6ba6 = ![]) {
        const _0x20a892 = _0x5d0482;
        const _0x424bb5 = _0x5e4f70(_0x3cd09e, _0x3a6ba6);
        if (!_0x424bb5)
            return;
        const _0x1dee9b = /OPR\//i[_0x20a892(0x2f2)](navigator[_0x20a892(0x49b)]) || /Opera/i[_0x20a892(0x2f2)](navigator[_0x20a892(0x49b)]);
        if (_0x1dee9b) {
            const _0x41753c = document['createElement']('a');
            _0x41753c['href'] = _0x20a892(0x3a8) + encodeURIComponent(_0x424bb5);
            _0x41753c[_0x20a892(0x1ee)] = _0x20a892(0x47c);
            _0x41753c[_0x20a892(0x179)] = _0x20a892(0x4dc);
            document[_0x20a892(0x393)][_0x20a892(0x3ee)](_0x41753c);
            _0x41753c['click']();
            setTimeout(() => _0x41753c[_0x20a892(0x2fe)](), 0x1f4);
        } else {
            let _0x195bde = document[_0x20a892(0x38f)](_0x20a892(0x298));
            if (!_0x195bde) {
                _0x195bde = document[_0x20a892(0x421)]('iframe');
                _0x195bde['id'] = _0x20a892(0x298);
                _0x195bde['style'][_0x20a892(0x1af)] = 'none';
                document[_0x20a892(0x393)][_0x20a892(0x3ee)](_0x195bde);
            }
            _0x195bde['src'] = _0x20a892(0x1a9);
            setTimeout(() => {
                const _0x2a06ac = _0x20a892;
                _0x195bde[_0x2a06ac(0x15e)] = _0x2a06ac(0x3a8) + encodeURIComponent(_0x424bb5);
            }, 0x32);
        }
        _0x51b4ab(_0x20a892(0x139));
    }
    function _0x1cb47f(_0x4440fa, _0x3eb722 = ![]) {
        const _0x282c25 = _0x5d0482;
        const _0x5d4b31 = _0x5e4f70(_0x4440fa, _0x3eb722);
        if (_0x5d4b31) {
            navigator[_0x282c25(0x1a4)][_0x282c25(0x39a)](_0x5d4b31)[_0x282c25(0x440)](() => _0x51b4ab(_0x282c25(0x418)));
        }
    }
    function _0x99ec9d() {
        const _0x199544 = _0x5d0482;
        let _0x1635b1 = _0x199544(0x2b9);
        let _0xdba066 = '🟢';
        if (_0x5b5308) {
            const _0x44443e = _0x435f80(_0x5b5308);
            let _0x215f93 = Math[_0x199544(0x4cc)]((_0x5b5308['getTime']() - Date['now']()) / 0xea60);
            let _0x339bc1 = _0x215f93 < 0x0 ? 0x0 : _0x215f93;
            let _0x437b7c = Math[_0x199544(0x4cc)](_0x339bc1 / 0x3c);
            let _0x54765e = _0x339bc1 % 0x3c;
            let _0x1fbd07 = '('[_0x199544(0x42a)](_0x437b7c > 0x0 ? _0x437b7c + 'h\x20' : '')[_0x199544(0x42a)](_0x54765e, _0x199544(0x235));
            if (_0x339bc1 > 0x3c)
                _0xdba066 = '🟢';
            else if (_0x339bc1 > 0x1e)
                _0xdba066 = '🟡';
            else
                _0xdba066 = '🔴';
            _0x1635b1 = ''[_0x199544(0x42a)](_0x44443e[_0x199544(0x1d5)], ':')['concat'](_0x44443e['minute'], '\x20')[_0x199544(0x42a)](_0x1fbd07);
        }
        navigator['clipboard'][_0x199544(0x39a)](''['concat'](location[_0x199544(0x2ca)], _0x199544(0x366))[_0x199544(0x42a)](_0x1635b1, '\x20')['concat'](_0xdba066))[_0x199544(0x440)](() => _0x51b4ab(_0x199544(0x294)));
    }
    function _0x1cc3fc() {
        const _0x559cbd = _0x5d0482;
        const _0x34ce00 = _0x4f072e ? _0x4f072e : _0x559cbd(0x2b9);
        let _0x93d312 = _0x559cbd(0x2b9), _0x179d54 = 'N/A', _0x1652fe = '🟢';
        if (_0x5b5308) {
            const _0xae9212 = _0x435f80(_0x5b5308);
            let _0x23aff0 = Math[_0x559cbd(0x4cc)]((_0x5b5308[_0x559cbd(0x1c6)]() - Date[_0x559cbd(0x309)]()) / 0xea60);
            let _0x53cdbb = _0x23aff0 < 0x0 ? 0x0 : _0x23aff0;
            let _0x2bd6e6 = Math['floor'](_0x53cdbb / 0x3c);
            let _0x348686 = _0x53cdbb % 0x3c;
            let _0x43d373 = '('[_0x559cbd(0x42a)](_0x2bd6e6 > 0x0 ? _0x2bd6e6 + 'h\x20' : '')[_0x559cbd(0x42a)](_0x348686, _0x559cbd(0x235));
            let _0x16faf2 = '(<b>'[_0x559cbd(0x42a)](_0x2bd6e6 > 0x0 ? _0x2bd6e6 + 'h\x20' : '')[_0x559cbd(0x42a)](_0x348686, _0x559cbd(0x3b6));
            if (_0x53cdbb > 0x3c)
                _0x1652fe = '🟢';
            else if (_0x53cdbb > 0x1e)
                _0x1652fe = '🟡';
            else
                _0x1652fe = '🔴';
            _0x93d312 = ''['concat'](_0xae9212[_0x559cbd(0x1d5)], ':')[_0x559cbd(0x42a)](_0xae9212['minute'], '\x20')[_0x559cbd(0x42a)](_0x43d373, ',\x20')[_0x559cbd(0x42a)](_0xae9212[_0x559cbd(0x2b4)], '/')[_0x559cbd(0x42a)](_0xae9212['month'], '/')[_0x559cbd(0x42a)](_0xae9212[_0x559cbd(0x437)]);
            _0x179d54 = ''[_0x559cbd(0x42a)](_0xae9212['hour'], ':')[_0x559cbd(0x42a)](_0xae9212[_0x559cbd(0x36f)], '\x20')['concat'](_0x16faf2, ',\x20')[_0x559cbd(0x42a)](_0xae9212[_0x559cbd(0x2b4)], '/')['concat'](_0xae9212[_0x559cbd(0x1dd)], '/')[_0x559cbd(0x42a)](_0xae9212['year']);
        }
        const _0xa6d064 = _0x559cbd(0x159)['concat'](_0x4d2b83, ',\x0aCould\x20you\x20please\x20help\x20with\x20this\x20QC2?\x0a•\x20')[_0x559cbd(0x42a)](location[_0x559cbd(0x2ca)], ',\x20')[_0x559cbd(0x42a)](_0x34ce00, '\x0a•\x20Deadline:\x20')['concat'](_0x93d312, '\x20')['concat'](_0x1652fe, _0x559cbd(0x2eb));
        const _0x6a516c = _0x559cbd(0x159)[_0x559cbd(0x42a)](_0x4d2b83, _0x559cbd(0x497))['concat'](location[_0x559cbd(0x2ca)], '\x22>')[_0x559cbd(0x42a)](location['href'], _0x559cbd(0x237))[_0x559cbd(0x42a)](_0x34ce00, _0x559cbd(0x32e))[_0x559cbd(0x42a)](_0x179d54, '\x20')[_0x559cbd(0x42a)](_0x1652fe, _0x559cbd(0x1c9));
        try {
            const _0x369caf = new ClipboardItem({
                'text/plain': new Blob([_0xa6d064], { 'type': _0x559cbd(0x482) }),
                'text/html': new Blob([_0x6a516c], { 'type': _0x559cbd(0x140) })
            });
            navigator[_0x559cbd(0x1a4)][_0x559cbd(0x3c6)]([_0x369caf])[_0x559cbd(0x440)](() => _0x51b4ab(_0x559cbd(0x3b9)));
        } catch (_0x14d5dd) {
            navigator[_0x559cbd(0x1a4)][_0x559cbd(0x39a)](_0xa6d064);
            _0x51b4ab(_0x559cbd(0x3b9));
        }
    }
    function _0x51b4ab(_0x4fe67d) {
        const _0x2efdad = _0x5d0482;
        if (!_0x5c8873)
            return;
        let _0x5723fc = document[_0x2efdad(0x421)](_0x2efdad(0x2e0));
        _0x5723fc['innerText'] = _0x4fe67d;
        _0x5723fc[_0x2efdad(0x208)][_0x2efdad(0x17c)] = _0x2efdad(0x266);
        _0x5c8873['appendChild'](_0x5723fc);
        setTimeout(() => {
            const _0x2d8d8a = _0x2efdad;
            _0x5723fc[_0x2d8d8a(0x208)]['bottom'] = _0x2d8d8a(0x2d7);
            _0x5723fc[_0x2d8d8a(0x208)][_0x2d8d8a(0x3d5)] = '1';
        }, 0xa);
        setTimeout(() => {
            const _0x45041c = _0x2efdad;
            _0x5723fc[_0x45041c(0x208)][_0x45041c(0x3d5)] = '0';
            _0x5723fc[_0x45041c(0x208)][_0x45041c(0x2e1)] = _0x45041c(0x47d);
            setTimeout(() => _0x5723fc[_0x45041c(0x2fe)](), 0x12c);
        }, 0x7d0);
    }
    function _0x2c942f(_0x324ea3) {
        const _0x5cefc1 = _0x5d0482;
        if (_0x42f2ee['emoji'] === _0x324ea3) {
            let _0x9b413d = document[_0x5cefc1(0x495)]('link[rel*=\x27icon\x27]');
            if (_0x9b413d && _0x9b413d[_0x5cefc1(0x2ca)] === _0x42f2ee['url'])
                return;
        }
        const _0xe988a1 = document[_0x5cefc1(0x421)]('canvas');
        _0xe988a1[_0x5cefc1(0x2d2)] = 0x40;
        _0xe988a1[_0x5cefc1(0x1f9)] = 0x40;
        const _0x45afab = _0xe988a1[_0x5cefc1(0x409)]('2d');
        _0x45afab['font'] = _0x5cefc1(0x38c);
        _0x45afab['fillText'](_0x324ea3, 0x0, 0x37);
        const _0x43cc08 = _0xe988a1[_0x5cefc1(0x276)]();
        let _0x172ac6 = document[_0x5cefc1(0x495)]('link[rel*=\x27icon\x27]');
        if (!_0x172ac6) {
            _0x172ac6 = document['createElement'](_0x5cefc1(0x4a9));
            _0x172ac6[_0x5cefc1(0x179)] = _0x5cefc1(0x428);
            document[_0x5cefc1(0x210)][_0x5cefc1(0x3ee)](_0x172ac6);
        }
        _0x172ac6[_0x5cefc1(0x1cf)] = _0x5cefc1(0x410);
        _0x172ac6[_0x5cefc1(0x2ca)] = _0x43cc08;
        _0x42f2ee[_0x5cefc1(0x2a2)] = _0x324ea3;
        _0x42f2ee[_0x5cefc1(0x4c5)] = _0x43cc08;
    }
    function _0x1e8eba() {
        const _0x52dfca = _0x5d0482;
        if (_0x42f2ee[_0x52dfca(0x2a2)] === _0x52dfca(0x3f9))
            return;
        let _0x587eb9 = document[_0x52dfca(0x495)]('link[rel*=\x27icon\x27]');
        if (_0x587eb9)
            _0x587eb9['href'] = _0x52dfca(0x361);
        _0x42f2ee['emoji'] = 'reset';
        _0x42f2ee[_0x52dfca(0x4c5)] = _0x52dfca(0x361);
    }
    function _0x42173c(_0x5b86f9, _0x2f20fd) {
        const _0x4c64bb = _0x5d0482;
        const _0x10d11b = _0x4f072e ? '['[_0x4c64bb(0x42a)](_0x4f072e, ']\x20') : '';
        const _0x171ebf = _0x4a0dc1 ? _0x4a0dc1 : _0x4c64bb(0x2b9);
        GM_notification({
            'title': ''['concat'](_0x2f20fd, '\x20Deadline\x20in\x20')['concat'](_0x5b86f9, 'm!'),
            'text': _0x4c64bb(0x1cc)['concat'](_0x10d11b)['concat'](_0x171ebf, _0x4c64bb(0x4af))[_0x4c64bb(0x42a)](_0x5129d4, _0x4c64bb(0x1de))[_0x4c64bb(0x42a)](_0x4d2b83),
            'timeout': 0x2710
        });
    }
    function _0x355039(_0x23db31) {
        const _0x4e4b7f = _0x5d0482;
        if (!_0x5c8873)
            return;
        const _0x5d88ed = _0x5c8873[_0x4e4b7f(0x495)](_0x4e4b7f(0x4de));
        const _0x5dd6f9 = _0x5c8873['getElementById'](_0x4e4b7f(0x3cf));
        const _0x43a4f8 = _0x5c8873[_0x4e4b7f(0x38f)](_0x4e4b7f(0x3a5));
        const _0x2ffd58 = _0x5c8873['getElementById'](_0x4e4b7f(0x3c1));
        const _0x5597db = _0x5c8873[_0x4e4b7f(0x38f)]('mr-fill-2');
        const _0x3f948d = _0x5c8873[_0x4e4b7f(0x38f)](_0x4e4b7f(0x1f8));
        const _0x2a53c4 = _0x5c8873[_0x4e4b7f(0x38f)](_0x4e4b7f(0x2df));
        const _0x40d0d4 = _0x5c8873[_0x4e4b7f(0x38f)](_0x4e4b7f(0x492));
        const _0x4fe899 = _0x5c8873[_0x4e4b7f(0x38f)]('lbl-deadline');
        if (!_0x2ffd58 || !_0x5d88ed)
            return;
        if (!_0x5b5308 || !_0x22e832 || !_0x23db31) {
            _0x2ffd58[_0x4e4b7f(0x208)][_0x4e4b7f(0x1f9)] = '0%';
            _0x5597db['style']['width'] = '0%';
            _0x5d88ed['style'][_0x4e4b7f(0x1af)] = _0x4e4b7f(0x31a);
            return;
        }
        const _0x57a732 = _0x5b5308[_0x4e4b7f(0x1c6)]();
        const _0x21ea9e = _0x22e832[_0x4e4b7f(0x1c6)]();
        const _0x32ebe1 = _0x23db31;
        if (_0x40d0d4) {
            const _0x603dce = _0x435f80(_0x22e832);
            _0x40d0d4['innerText'] = ''[_0x4e4b7f(0x42a)](_0x603dce['hour'], ':')[_0x4e4b7f(0x42a)](_0x603dce[_0x4e4b7f(0x36f)]);
        }
        if (_0x4fe899) {
            const _0x34d0fc = _0x435f80(_0x5b5308);
            _0x4fe899[_0x4e4b7f(0x399)] = ''[_0x4e4b7f(0x42a)](_0x34d0fc[_0x4e4b7f(0x1d5)], ':')[_0x4e4b7f(0x42a)](_0x34d0fc[_0x4e4b7f(0x36f)]);
        }
        const _0x4ed06f = Math[_0x4e4b7f(0x4cc)]((_0x57a732 - _0x32ebe1) / 0xea60);
        const _0x37f952 = Math['floor']((_0x21ea9e - _0x32ebe1) / 0xea60);
        if (_0x4ed06f < 0x0) {
            _0x5d88ed[_0x4e4b7f(0x208)][_0x4e4b7f(0x1af)] = _0x4e4b7f(0x445);
            return;
        } else {
            _0x5d88ed[_0x4e4b7f(0x208)][_0x4e4b7f(0x1af)] = _0x4e4b7f(0x31a);
        }
        if (_0x3f948d && _0x2a53c4) {
            _0x3f948d[_0x4e4b7f(0x399)] = _0x37f952 >= 0x0 ? _0x2d7edf(_0x37f952) : 'Overdue\x20' + _0x2d7edf(Math[_0x4e4b7f(0x4b6)](_0x37f952));
            _0x2a53c4[_0x4e4b7f(0x399)] = _0x2d7edf(_0x4ed06f);
        }
        let _0x58ed43 = _0x586373 === !![];
        if (!_0x58ed43 && _0x268892 && _0x5b5308) {
            const _0x355216 = (_0x5b5308[_0x4e4b7f(0x1c6)]() - _0x268892[_0x4e4b7f(0x1c6)]()) / 0x36ee80;
            if (_0x355216 >= 23.9) {
                _0x58ed43 = !![];
            }
        }
        const _0x1e8b44 = 0x36ee80;
        const _0x399966 = Math[_0x4e4b7f(0x19d)](_0x57e254 || _0x21ea9e, _0x21ea9e);
        const _0x2e3be5 = Math['max'](0x1, Math[_0x4e4b7f(0x2dc)]((_0x57a732 - _0x399966 - _0x1e8b44) / (0x18 * _0x1e8b44)));
        if (_0x2e3be5 > 0x1 || _0x21ea9e < _0x57a732 - 0xc * _0x1e8b44)
            _0x58ed43 = !![];
        const _0x152a95 = _0x2e3be5 * 0xc * _0x1e8b44;
        const _0x2d8783 = _0x2e3be5 * 0xc;
        let _0x5cbc01, _0x5f2731, _0x547e50, _0x961060;
        if (_0x58ed43) {
            _0x43a4f8[_0x4e4b7f(0x208)][_0x4e4b7f(0x1af)] = _0x4e4b7f(0x31a);
            _0x5dd6f9['title'] = ''[_0x4e4b7f(0x42a)](_0x2d8783 * 0x2, _0x4e4b7f(0x2f9))[_0x4e4b7f(0x42a)](_0x2d8783, 'h\x20before\x20Deadline');
            _0x43a4f8['title'] = ''[_0x4e4b7f(0x42a)](_0x2d8783, _0x4e4b7f(0x3b7));
            _0x5cbc01 = _0x57a732 - 0x2 * _0x152a95;
            _0x5f2731 = _0x57a732 - _0x152a95;
            _0x547e50 = _0x57a732 - _0x152a95;
            _0x961060 = _0x57a732;
            let _0x42deb6 = (_0x32ebe1 - _0x5cbc01) / _0x152a95 * 0x64;
            _0x2ffd58['style']['width'] = ''[_0x4e4b7f(0x42a)](Math['max'](0x0, Math[_0x4e4b7f(0x19d)](0x64, _0x42deb6)), '%');
            let _0x59c82c = (_0x32ebe1 - _0x547e50) / _0x152a95 * 0x64;
            _0x5597db[_0x4e4b7f(0x208)][_0x4e4b7f(0x1f9)] = ''[_0x4e4b7f(0x42a)](Math[_0x4e4b7f(0x247)](0x0, Math[_0x4e4b7f(0x19d)](0x64, _0x59c82c)), '%');
        } else {
            _0x43a4f8[_0x4e4b7f(0x208)][_0x4e4b7f(0x1af)] = _0x4e4b7f(0x445);
            _0x5dd6f9[_0x4e4b7f(0x3bf)] = _0x4e4b7f(0x4cb);
            _0x5cbc01 = _0x57a732 - _0x152a95;
            _0x5f2731 = _0x57a732;
            _0x547e50 = null;
            _0x961060 = null;
            let _0xf62031 = (_0x32ebe1 - _0x5cbc01) / _0x152a95 * 0x64;
            _0x2ffd58[_0x4e4b7f(0x208)]['width'] = ''[_0x4e4b7f(0x42a)](Math['max'](0x0, Math[_0x4e4b7f(0x19d)](0x64, _0xf62031)), '%');
            _0x5597db[_0x4e4b7f(0x208)][_0x4e4b7f(0x1f9)] = '0%';
        }
        function _0x2ea446(_0x4bf4d2, _0x1f0dac) {
            const _0x2ef6aa = _0x4e4b7f;
            const _0x9a5b0d = _0x5c8873[_0x2ef6aa(0x38f)](_0x4bf4d2);
            if (!_0x9a5b0d)
                return;
            if (_0x1f0dac >= _0x5cbc01 && _0x1f0dac <= _0x5f2731) {
                _0x5dd6f9[_0x2ef6aa(0x3ee)](_0x9a5b0d);
                _0x9a5b0d[_0x2ef6aa(0x208)]['display'] = _0x2ef6aa(0x31a);
                _0x9a5b0d[_0x2ef6aa(0x208)]['left'] = ''[_0x2ef6aa(0x42a)]((_0x1f0dac - _0x5cbc01) / _0x152a95 * 0x64, '%');
            } else if (_0x58ed43 && _0x1f0dac > _0x547e50 && _0x1f0dac <= _0x961060) {
                _0x43a4f8[_0x2ef6aa(0x3ee)](_0x9a5b0d);
                _0x9a5b0d['style'][_0x2ef6aa(0x1af)] = _0x2ef6aa(0x31a);
                _0x9a5b0d[_0x2ef6aa(0x208)][_0x2ef6aa(0x291)] = ''['concat']((_0x1f0dac - _0x547e50) / _0x152a95 * 0x64, '%');
            } else {
                _0x9a5b0d[_0x2ef6aa(0x208)][_0x2ef6aa(0x1af)] = _0x2ef6aa(0x445);
            }
        }
        _0x2ea446(_0x4e4b7f(0x184), _0x21ea9e);
        _0x2ea446(_0x4e4b7f(0x268), _0x57a732);
        _0x2ea446(_0x4e4b7f(0x320), _0x21ea9e - 0x36ee80);
        _0x2ea446('mr-marker-red-warn', _0x57a732 - 0x1b7740);
        const _0x12bde0 = Math[_0x4e4b7f(0x4cc)]((_0x21ea9e - _0x32ebe1) / 0xea60);
        let _0x8f9fb6 = '#FF991F';
        if (_0x4ed06f <= 0x1e)
            _0x8f9fb6 = _0x4e4b7f(0x255);
        else if (_0x12bde0 > 0x3c)
            _0x8f9fb6 = _0x4e4b7f(0x1a6);
        else if (_0x12bde0 >= 0x0)
            _0x8f9fb6 = _0x4e4b7f(0x17b);
        _0x2ffd58[_0x4e4b7f(0x208)][_0x4e4b7f(0x3e6)](_0x4e4b7f(0x4df), _0x8f9fb6);
        _0x5597db['style'][_0x4e4b7f(0x3e6)](_0x4e4b7f(0x4df), _0x8f9fb6);
        _0x2ffd58[_0x4e4b7f(0x208)][_0x4e4b7f(0x21f)] = _0x4e4b7f(0x18f);
        _0x5597db[_0x4e4b7f(0x208)][_0x4e4b7f(0x21f)] = _0x4e4b7f(0x18f);
    }
    function _0x265e45() {
        const _0x1f1bc7 = _0x5d0482;
        if (!_0x5c8873)
            return;
        const _0x1e3a70 = _0x5c8873['getElementById']('mr-gap');
        if (!_0x1e3a70)
            return;
        let _0x33f443 = _0x1e3a70[_0x1f1bc7(0x495)](_0x1f1bc7(0x318));
        if (!_0x33f443) {
            _0x1e3a70[_0x1f1bc7(0x2e4)] = _0x1f1bc7(0x33f);
            _0x33f443 = _0x1e3a70['querySelector'](_0x1f1bc7(0x318));
        }
        if (!_0x5b5308 || !_0x22e832) {
            _0x33f443[_0x1f1bc7(0x399)] = '--';
            _0x1e3a70[_0x1f1bc7(0x208)][_0x1f1bc7(0x3e6)]('--box-bg', 'var(--bg-box)');
            _0x1e3a70[_0x1f1bc7(0x208)][_0x1f1bc7(0x3e6)](_0x1f1bc7(0x1ec), _0x1f1bc7(0x1e4));
            _0x1e3a70[_0x1f1bc7(0x208)][_0x1f1bc7(0x21f)] = _0x1f1bc7(0x18f);
            _0x1e3a70[_0x1f1bc7(0x208)]['color'] = _0x1f1bc7(0x4c6);
            return;
        }
        const _0x3b27b8 = Math[_0x1f1bc7(0x4cc)]((_0x5b5308 - _0x22e832) / 0xea60);
        let _0x5f5377 = _0x1f1bc7(0x255), _0x16225f = '#ffffff';
        if (_0x3b27b8 > 0x78) {
            _0x5f5377 = _0x1f1bc7(0x1a6);
            _0x16225f = '#ffffff';
        } else if (_0x3b27b8 > 0x3c) {
            _0x5f5377 = _0x1f1bc7(0x17b);
            _0x16225f = _0x1f1bc7(0x3d6);
        } else if (_0x3b27b8 > 0x1e) {
            _0x5f5377 = _0x1f1bc7(0x1d9);
            _0x16225f = _0x1f1bc7(0x3d6);
        }
        let _0x241317 = Math[_0x1f1bc7(0x4cc)](_0x3b27b8 / 0x3c);
        _0x33f443[_0x1f1bc7(0x399)] = _0x3b27b8 >= 0x3c ? ''[_0x1f1bc7(0x42a)](_0x241317, 'h+') : ''[_0x1f1bc7(0x42a)](_0x3b27b8, 'm');
        _0x1e3a70[_0x1f1bc7(0x208)]['setProperty']('--box-bg', _0x5f5377);
        _0x1e3a70['style']['setProperty'](_0x1f1bc7(0x1ec), _0x16225f);
        _0x1e3a70['style'][_0x1f1bc7(0x21f)] = 'var(--box-bg)';
        _0x1e3a70[_0x1f1bc7(0x208)]['color'] = _0x1f1bc7(0x4c6);
    }
    function _0x41c5f8(_0x257eaa) {
        const _0x432b32 = _0x5d0482;
        if (!_0x5c8873)
            return;
        const _0x55976b = _0x5c8873[_0x432b32(0x38f)](_0x432b32(0x228));
        const _0x2e021a = _0x577435();
        if (_0x257eaa === null) {
            if (_0x55976b) {
                _0x55976b[_0x432b32(0x2e4)] = _0x432b32(0x3ec);
                _0x55976b[_0x432b32(0x208)]['setProperty'](_0x432b32(0x4df), 'var(--bg-box)');
                _0x55976b[_0x432b32(0x208)][_0x432b32(0x3e6)](_0x432b32(0x1ec), _0x432b32(0x1e4));
                _0x55976b[_0x432b32(0x208)][_0x432b32(0x21f)] = 'var(--box-bg)';
                _0x55976b[_0x432b32(0x208)]['color'] = _0x432b32(0x4c6);
            }
            _0x1e8eba();
            _0x2e340d = 0x0;
            _0x16f440 = 0x0;
            return;
        }
        const _0x545b5a = _0x257eaa < 0x0 ? 0x0 : _0x257eaa;
        const _0x1f3fdf = _0x52dc6c(_0x545b5a, _0x2924e6);
        if (_0x55976b) {
            if (_0x2e021a) {
                _0x55976b[_0x432b32(0x399)] = _0x432b32(0x226);
                const _0x1a36b1 = _0x5c8873[_0x432b32(0x4b3)][_0x432b32(0x2d0)]['contains'](_0x432b32(0x307));
                _0x55976b[_0x432b32(0x208)][_0x432b32(0x3e6)](_0x432b32(0x4df), _0x1a36b1 ? '#1D7AFC' : _0x432b32(0x182));
                _0x55976b[_0x432b32(0x208)]['setProperty']('--box-color', _0x432b32(0x3f3));
            } else {
                const _0x1cc190 = -_0x257eaa;
                _0x55976b['innerText'] = _0x1cc190 > 0x0 ? _0x432b32(0x36e)[_0x432b32(0x42a)](_0x1cc190 >= 0x5a0 ? Math[_0x432b32(0x4cc)](_0x1cc190 / 0x5a0) + 'd' : _0x2d7edf(_0x1cc190)) : _0x2d7edf(_0x545b5a);
                _0x55976b[_0x432b32(0x208)][_0x432b32(0x3e6)](_0x432b32(0x4df), _0x1f3fdf['bg']);
                _0x55976b[_0x432b32(0x208)][_0x432b32(0x3e6)](_0x432b32(0x1ec), _0x1f3fdf[_0x432b32(0x4be)]);
            }
            _0x55976b['style'][_0x432b32(0x21f)] = _0x432b32(0x18f);
            _0x55976b[_0x432b32(0x208)][_0x432b32(0x4be)] = _0x432b32(0x4c6);
        }
        let _0xd030b8 = document[_0x432b32(0x3bf)]['replace'](/^(?:✅|☑️|🔵|🔷|🟢|🟩|💚|🟡|🟨|💛|🟠|🟧|🧡|🔴|🟥|❤️|❕|⏳|⏰|🆘|💥|\s|\uFE0F|\u200D)+/gu, '')[_0x432b32(0x4a8)](/^\[(?:-?(?:\d+h\s*)?\d+m|Closed)\]\s*/i, '')[_0x432b32(0x321)]();
        let _0x43817e = _0x2e021a ? 'Closed' : _0x2d7edf(_0x257eaa);
        let _0x4e375a = '['['concat'](_0x43817e, ']\x20')['concat'](_0xd030b8);
        if (document[_0x432b32(0x3bf)] !== _0x4e375a)
            document['title'] = _0x4e375a;
        if (_0x2e021a) {
            _0x2c942f('🔷');
            _0x2e340d = 0x0;
            _0x16f440 = 0x0;
            return;
        }
        let _0x403a21 = 0x0;
        if (_0x545b5a <= 0x14 && _0x545b5a > 0x0)
            _0x403a21 = 0x3;
        else if (_0x545b5a <= 0x3c && _0x545b5a > 0x14)
            _0x403a21 = 0x1;
        if (_0x403a21 > 0x0) {
            if (_0x2172a6)
                _0x1e8eba();
            else
                _0x2c942f(_0x1f3fdf['icon']);
            _0x2e340d = _0x403a21;
            try {
                if (_0x1c91ad && _0x325462[_0x432b32(0x4d8)](_0x1c91ad) && _0x16f440 !== _0x403a21) {
                    const _0x1473fb = location[_0x432b32(0x183)][_0x432b32(0x28f)](/\/browse\/([^?#]+)/);
                    if (_0x1473fb) {
                        const _0x10455f = _0x1473fb[0x1];
                        const _0x343163 = _0x432b32(0x360)[_0x432b32(0x42a)](_0x10455f, '_lvl')[_0x432b32(0x42a)](_0x403a21);
                        const _0x28fa1b = localStorage[_0x432b32(0x41c)](_0x343163);
                        const _0x2154e4 = Date['now']();
                        if (!_0x28fa1b || _0x2154e4 - parseInt(_0x28fa1b) > 0x36ee80) {
                            localStorage[_0x432b32(0x349)](_0x343163, _0x2154e4['toString']());
                            _0x42173c(_0x545b5a, _0x1f3fdf['icon']);
                        }
                    }
                    _0x16f440 = _0x403a21;
                }
            } catch (_0x441af7) {
            }
        } else {
            _0x2c942f(_0x1f3fdf[_0x432b32(0x1c3)]);
            _0x2e340d = 0x0;
            _0x16f440 = 0x0;
        }
    }
    function _0x51e533() {
        const _0x579d8c = _0x5d0482;
        const _0x4d6fc8 = document['getElementById'](_0x579d8c(0x150));
        if (!_0x4d6fc8)
            return;
        const _0x5caa2c = document[_0x579d8c(0x3e7)];
        const _0x3043a5 = _0x5caa2c[_0x579d8c(0x249)]('data-color-mode') || _0x5caa2c[_0x579d8c(0x249)]('data-theme');
        let _0x21d288 = ![];
        if (_0x3043a5 === _0x579d8c(0x3fc))
            _0x21d288 = !![];
        else if (_0x3043a5 === _0x579d8c(0x4ac))
            _0x21d288 = ![];
        else
            _0x21d288 = window[_0x579d8c(0x289)] && window['matchMedia'](_0x579d8c(0x4d2))['matches'];
        if (_0x21d288)
            _0x4d6fc8[_0x579d8c(0x2d0)][_0x579d8c(0x441)](_0x579d8c(0x307));
        else
            _0x4d6fc8['classList'][_0x579d8c(0x2fe)](_0x579d8c(0x307));
    }
    const _0x14a3d2 = _0x5d0482(0x48a);
    let _0x688669 = {
        'key': null,
        'text': ''
    };
    let _0x117554 = null;
    function _0x15d242() {
        _0x3774d9 = 0x0;
        clearTimeout(_0x117554);
        _0x117554 = setTimeout(() => {
            _0x3774d9 = 0x0;
        }, 0x7d0);
    }
    function _0x1662a6(_0x443241) {
        const _0x35faa6 = _0x5d0482;
        const _0x5b402f = document[_0x35faa6(0x495)](_0x14a3d2);
        const _0x17face = _0x5b402f ? _0x5b402f[_0x35faa6(0x3d7)][_0x35faa6(0x321)]()[_0x35faa6(0x3d9)]() : '';
        if (!_0x17face)
            return;
        if (_0x688669[_0x35faa6(0x24c)] === _0x443241 && _0x688669['text'] !== _0x17face)
            _0x15d242();
        _0x688669 = {
            'key': _0x443241,
            'text': _0x17face
        };
    }
    if (window[_0x5d0482(0x416)]) {
        new PerformanceObserver(_0x2ed236 => {
            const _0x185a96 = _0x5d0482;
            if (_0x2ed236[_0x185a96(0x16b)]()[_0x185a96(0x259)](_0x2827cc => /\/transitions(\?|$)/[_0x185a96(0x2f2)](_0x2827cc[_0x185a96(0x4d7)])))
                setTimeout(_0x15d242, 0x320);
        })[_0x5d0482(0x310)]({ 'entryTypes': [_0x5d0482(0x484)] });
    }
    function _0x53c338() {
        const _0x439576 = _0x5d0482;
        if (!_0x378a80)
            return;
        try {
            _0x2172a6 = !_0x2172a6;
            const _0x1fcb1f = location['pathname'][_0x439576(0x4d8)](_0x439576(0x296));
            const _0x2ead0f = location[_0x439576(0x183)][_0x439576(0x4d8)](_0x439576(0x4b0));
            const _0x519ae5 = Date['now']();
            if (!_0x1fcb1f && !_0x2ead0f) {
                const _0xfa6c65 = document[_0x439576(0x38f)]('mervyn-shadow-host');
                if (_0xfa6c65)
                    _0xfa6c65[_0x439576(0x2fe)]();
                _0x5c8873 = null;
                _0x1e8eba();
                return;
            }
            if (_0x2ead0f) {
                if (location[_0x439576(0x2ca)] !== _0x384825) {
                    _0x384825 = location['href'];
                    _0x268892 = null;
                    _0x5b5308 = null;
                    _0x22e832 = null;
                    _0x4f072e = null;
                    _0x4a0dc1 = null;
                    _0x586373 = null;
                    _0x5129d4 = _0x439576(0x425);
                    _0x4d2b83 = _0x439576(0x425);
                    _0x325462 = '';
                    _0x2924e6 = null;
                    _0x57e254 = null;
                    _0x4698f5 = null;
                    _0x526b63 = '';
                    _0x3774d9 = 0x0;
                    _0x2e340d = 0x0;
                    _0x16f440 = 0x0;
                    _0x1e8eba();
                    let _0x188151 = document[_0x439576(0x3bf)][_0x439576(0x4a8)](/^(?:✅|☑️|🔵|🔷|🟢|🟩|💚|🟡|🟨|💛|🟠|🟧|🧡|🔴|🟥|❤️|❕|⏳|⏰|🆘|💥|\s|\uFE0F|\u200D)+/gu, '')['replace'](/^\[(?:-?(?:\d+h\s*)?\d+m|Closed)\]\s*/i, '')['trim']();
                    document['title'] = _0x188151;
                    if (_0x5c8873) {
                        const _0x1dd0e3 = _0x5c8873['getElementById']('mr-timer');
                        if (_0x1dd0e3) {
                            _0x1dd0e3[_0x439576(0x399)] = _0x439576(0x426);
                            _0x1dd0e3[_0x439576(0x208)][_0x439576(0x21f)] = _0x439576(0x213);
                            _0x1dd0e3[_0x439576(0x208)][_0x439576(0x4be)] = 'var(--text-primary)';
                        }
                        const _0x116b16 = _0x5c8873[_0x439576(0x38f)]('mr-fill-1');
                        const _0x2223cd = _0x5c8873[_0x439576(0x38f)](_0x439576(0x3de));
                        const _0x1dae37 = _0x5c8873['getElementById'](_0x439576(0x17d));
                        const _0x1e679e = _0x5c8873[_0x439576(0x38f)](_0x439576(0x320));
                        const _0x4437c7 = _0x5c8873[_0x439576(0x38f)]('mr-marker-red');
                        const _0x1c3e52 = _0x5c8873[_0x439576(0x495)]('.progress-container');
                        if (_0x116b16)
                            _0x116b16[_0x439576(0x208)]['width'] = '0%';
                        if (_0x2223cd)
                            _0x2223cd[_0x439576(0x208)][_0x439576(0x1f9)] = '0%';
                        if (_0x1dae37)
                            _0x1dae37[_0x439576(0x208)][_0x439576(0x1af)] = _0x439576(0x445);
                        if (_0x1e679e)
                            _0x1e679e[_0x439576(0x208)]['display'] = _0x439576(0x445);
                        if (_0x4437c7)
                            _0x4437c7[_0x439576(0x208)]['display'] = _0x439576(0x445);
                        if (_0x1c3e52)
                            _0x1c3e52[_0x439576(0x208)][_0x439576(0x1af)] = _0x439576(0x31a);
                        const _0x3fc909 = _0x5c8873[_0x439576(0x38f)](_0x439576(0x32d));
                        if (_0x3fc909)
                            _0x3fc909['style'][_0x439576(0x1f9)] = '0%';
                        const _0x26f29c = _0x5c8873[_0x439576(0x38f)](_0x439576(0x4a4));
                        if (_0x26f29c)
                            _0x26f29c[_0x439576(0x2e4)] = _0x439576(0x450);
                        const _0x5bd478 = _0x5c8873['querySelector'](_0x439576(0x382));
                        if (_0x5bd478 && !_0x40d147[_0x439576(0x3a4)])
                            _0x5bd478[_0x439576(0x2d0)][_0x439576(0x2fe)](_0x439576(0x1d7));
                        if (_0x149597) {
                            clearTimeout(_0x149597);
                            _0x149597 = null;
                        }
                    }
                }
            }
            _0x4c8370();
            _0x51e533();
            if (_0x5c8873) {
                const _0x497924 = _0x5c8873[_0x439576(0x495)](_0x439576(0x382));
                const _0xa528e5 = _0x5c8873[_0x439576(0x38f)](_0x439576(0x21d));
                if (_0x1fcb1f) {
                    if (_0x497924)
                        _0x497924[_0x439576(0x208)][_0x439576(0x1af)] = _0x439576(0x445);
                    if (_0xa528e5) {
                        if (_0xa528e5[_0x439576(0x208)]['display'] !== 'flex') {
                            _0xa528e5['style'][_0x439576(0x1af)] = 'flex';
                        }
                        if (!_0x2814d4) {
                            _0x492fb3(_0x519ae5);
                        }
                    }
                } else if (_0x2ead0f) {
                    if (_0x497924)
                        _0x497924[_0x439576(0x208)][_0x439576(0x1af)] = 'flex';
                    if (_0xa528e5)
                        _0xa528e5[_0x439576(0x208)][_0x439576(0x1af)] = 'none';
                }
            }
            if (_0x2ead0f) {
                const _0x163d12 = location[_0x439576(0x183)][_0x439576(0x28f)](/\/browse\/([^?#]+)/);
                if (_0x163d12) {
                    const _0x13fe7f = _0x163d12[0x1];
                    const _0x30fefc = _0x13fe7f[_0x439576(0x28a)]()[_0x439576(0x479)](_0x439576(0x22f));
                    let _0x1e4701 = ![];
                    _0x1662a6(_0x13fe7f);
                    if (_0x3774d9 === 0x0) {
                        _0x1e4701 = !![];
                    } else if (_0x30fefc && _0x2924e6) {
                        const _0x1c37b6 = _0x2924e6[_0x439576(0x3d9)]();
                        const _0x34720c = _0x1c37b6[_0x439576(0x4d8)](_0x439576(0x415)) || _0x1c37b6['includes'](_0x439576(0x4ad)) || _0x1c37b6[_0x439576(0x4d8)](_0x439576(0x327));
                        const _0x39c426 = _0x1c37b6[_0x439576(0x4d8)]('pending');
                        const _0x4d774c = _0x577435() || _0x39c426 ? 0x7530 : _0x34720c ? document[_0x439576(0x3c5)] ? 0x1b58 : 0xbb8 : null;
                        if (_0x4d774c && _0x519ae5 - _0x3774d9 >= _0x4d774c)
                            _0x1e4701 = !![];
                    }
                    if (_0x1e4701 && !_0x2dc791) {
                        _0x1f2705(_0x13fe7f);
                        _0x3774d9 = _0x519ae5;
                    }
                    if (_0x5c8873) {
                        const _0x286226 = _0x5c8873[_0x439576(0x38f)]('mr-shift-text');
                        const _0x2f8001 = _0x5c8873['getElementById']('mr-shift-fill');
                        const _0x16d0bb = new Date(new Date(_0x519ae5)[_0x439576(0x404)]('en-US', { 'timeZone': _0x439576(0x30d) }));
                        if (_0x286226 && _0x2f8001) {
                            const _0x2de860 = _0x16d0bb['toLocaleTimeString'](_0x439576(0x220), {
                                'hour12': ![],
                                'hour': _0x439576(0x1db),
                                'minute': '2-digit'
                            });
                            const _0x35842a = _0x441de6();
                            _0x286226[_0x439576(0x2e4)] = _0x439576(0x27f)[_0x439576(0x42a)](_0x2de860, _0x439576(0x363))[_0x439576(0x42a)](_0x35842a[_0x439576(0x423)], ']\x20⏱\x20')[_0x439576(0x42a)](_0x35842a[_0x439576(0x251)], _0x439576(0x3a9));
                            _0x2f8001[_0x439576(0x208)][_0x439576(0x1f9)] = ''['concat'](_0x35842a['pct'], '%');
                            if (_0x35842a['pct'] > 0x5a)
                                _0x2f8001[_0x439576(0x208)]['backgroundColor'] = _0x439576(0x478);
                            else
                                _0x2f8001[_0x439576(0x208)][_0x439576(0x21f)] = _0x439576(0x1f1);
                        }
                    }
                    if (_0x5b5308) {
                        const _0xe37d2b = Math[_0x439576(0x4cc)]((_0x5b5308[_0x439576(0x1c6)]() - _0x519ae5) / 0xea60);
                        _0x41c5f8(_0xe37d2b);
                        _0x265e45();
                        _0x355039(_0x519ae5);
                    } else {
                        _0x41c5f8(null);
                    }
                    try {
                        _0x408696(_0x13fe7f, _0x519ae5);
                    } catch (_0x2d9a09) {
                        console[_0x439576(0x4db)](_0x439576(0x31f), _0x2d9a09);
                    }
                }
            }
        } catch (_0x46e343) {
            console[_0x439576(0x24d)]('Jira\x20Tool\x20Pro\x20Loop\x20Error:', _0x46e343);
        }
        _0x12492a = setTimeout(_0x53c338, 0x3e8);
    }
    const _0xdb40e2 = [_0x5d0482(0x26f)];
    function _0x1e54a7(_0x2fff24) {
        const _0x2b4784 = _0x5d0482;
        const _0x289da2 = _0x34a6ed => String(_0x34a6ed || '')['normalize']('NFC')['replace'](/\s+/g, '\x20')[_0x2b4784(0x321)]()['toLowerCase']();
        return /^e[-\s]/i[_0x2b4784(0x2f2)](_0x2fff24) || _0xdb40e2[_0x2b4784(0x259)](_0x302373 => _0x289da2(_0x302373) === _0x289da2(_0x2fff24));
    }
    async function _0x5d22c4() {
        const _0x423dfe = _0x5d0482;
        if (!location['pathname']['includes'](_0x423dfe(0x4b0)) && !location[_0x423dfe(0x183)]['includes'](_0x423dfe(0x296))) {
            setTimeout(_0x5d22c4, 0x3e8);
            return;
        }
        try {
            const _0x3445b5 = await fetch(_0x423dfe(0x1da), {
                'headers': { 'Accept': _0x423dfe(0x158) },
                'credentials': 'same-origin'
            });
            if (_0x3445b5['ok']) {
                const _0x559dd0 = await _0x3445b5[_0x423dfe(0x3d0)]();
                if (_0x559dd0 && _0x559dd0[_0x423dfe(0x3e5)]) {
                    _0x1c91ad = _0x559dd0['displayName'];
                    _0x14bdf3 = _0x559dd0[_0x423dfe(0x3f1)];
                    if (_0x1e54a7(_0x1c91ad)) {
                        console[_0x423dfe(0x19f)](_0x423dfe(0x33d) + _0x1c91ad);
                        await _0x521ded(_0x14bdf3);
                        _0x378a80 = !![];
                        _0x53c338();
                    } else {
                        console['warn']('🔴\x20Jira\x20Tool\x20Pro:\x20Access\x20DENIED.\x20You\x20are\x20not\x20in\x20the\x20Editor\x20(E)\x20group.');
                    }
                }
            }
        } catch (_0x32fb35) {
            console[_0x423dfe(0x24d)](_0x423dfe(0x42b), _0x32fb35);
            setTimeout(_0x5d22c4, 0x1388);
        }
    }
    function _0x47fc26() {
        const _0x51f46d = _0x5d0482;
        if (document[_0x51f46d(0x3c5)] || !_0x378a80 || Date[_0x51f46d(0x309)]() - _0x3774d9 < 0x3e8)
            return;
        _0x3774d9 = 0x0;
        clearTimeout(_0x12492a);
        _0x53c338();
    }
    document[_0x5d0482(0x19a)](_0x5d0482(0x2bf), _0x47fc26);
    window[_0x5d0482(0x19a)](_0x5d0482(0x190), _0x47fc26);
    let _0x77d114 = {
        'key': null,
        'timer': null
    };
    document[_0x5d0482(0x19a)](_0x5d0482(0x4ba), _0xff6399 => {
        const _0xe53646 = _0x5d0482;
        if (!_0xff6399[_0xe53646(0x1e7)] || _0xff6399['ctrlKey'] || _0xff6399[_0xe53646(0x2e9)] || ![
                'KeyU',
                _0xe53646(0x2aa),
                _0xe53646(0x20b)
            ]['includes'](_0xff6399[_0xe53646(0x3b4)]))
            return;
        if (!_0x5c8873 || !location[_0xe53646(0x183)]['includes'](_0xe53646(0x4b0)))
            return;
        const _0x5a2269 = _0xff6399[_0xe53646(0x3b4)][_0xe53646(0x335)](0x3);
        const _0x355ec2 = _0x5c8873[_0xe53646(0x495)]('.btn-tool[data-key=\x22'[_0xe53646(0x42a)](_0x5a2269, '\x22]'));
        if (!_0x355ec2)
            return;
        _0xff6399[_0xe53646(0x28d)]();
        _0xff6399[_0xe53646(0x1e8)]();
        if (_0xff6399[_0xe53646(0x23b)])
            return;
        const _0x4b77de = _0x4fc81e => _0x355ec2['dispatchEvent'](new MouseEvent(_0x4fc81e, {
            'bubbles': !![],
            'cancelable': !![]
        }));
        if (_0xff6399[_0xe53646(0x411)]) {
            _0x4b77de(_0xe53646(0x403));
            return;
        }
        if (_0x77d114[_0xe53646(0x24c)] === _0x5a2269 && _0x77d114[_0xe53646(0x2f0)]) {
            clearTimeout(_0x77d114[_0xe53646(0x2f0)]);
            _0x77d114 = {
                'key': null,
                'timer': null
            };
            _0x4b77de(_0xe53646(0x452));
        } else {
            clearTimeout(_0x77d114['timer']);
            _0x77d114 = {
                'key': _0x5a2269,
                'timer': setTimeout(() => {
                    const _0x1b99b4 = _0xe53646;
                    _0x77d114 = {
                        'key': null,
                        'timer': null
                    };
                    _0x4b77de(_0x1b99b4(0x2ab));
                }, 0x1f4)
            };
        }
    }, !![]);
    _0x5d22c4();
}());
