// ==UserScript==
// @name         Jira Folder Opener & Deadline Pro (Final)
// @namespace    http://tampermonkey.net/
// @version      6.20
// @description  Bản 6.20: Ly khai hoàn toàn khỏi React DOM bằng Floating Panel. Chống Crash 100%.
// @match        *://kolbiss.jira.com/browse/*
// @grant        GM_notification
// @updateURL    https://jira-pro-js.pages.dev/jira_tool.js
// @downloadURL  https://jira-pro-js.pages.dev/jira_tool.js
// ==/UserScript==

(function() {
    'use strict';

    const TARGET_ASSIGNEE = "E- Nguyen Quoc Doan (Mervyn) OS-V QS - XO";

    let blinkInterval = null;
    let isAltState = false;
    let currentAlertLevel = 0; 
    let notifiedLevel = 0;     
    let currentEmoji = '';
    let currentMinsLeft = 0;

    let cachedDeadlineDate = null;
    let currentUrl = location.href;

    // ==========================================
    // 1. CÁC HÀM LẤY DỮ LIỆU
    // ==========================================
    
    function getJiraDate() {
        let year = null, month = null, day = null;
        const createdEl = document.querySelector('p[data-renderer-start-pos="1"]');
        if (createdEl && createdEl.innerText.includes('Created:')) {
            const match = createdEl.innerText.match(/Created:\s*([0-9-:\s]+)/);
            if (match) {
                const parts = match[1].trim().split(' ')[0].split('-');
                if (parts.length === 3) { year = parts[0]; month = parts[1]; day = parts[2]; }
            }
        }
        if (!year) {
            const orderBtn = document.querySelector('button[aria-label="Edit Order creation time"]');
            if (orderBtn && orderBtn.parentElement) {
                const dateObj = new Date(orderBtn.parentElement.innerText.trim());
                if (!isNaN(dateObj.getTime())) {
                    year = dateObj.getFullYear().toString();
                    month = String(dateObj.getMonth() + 1).padStart(2, '0');
                    day = String(dateObj.getDate()).padStart(2, '0');
                }
            }
        }
        return { year, month, day };
    }

    function getAssignmentData() {
        const titleEl = document.querySelector('h1[data-testid="issue.views.issue-base.foundation.summary.heading"]');
        let assignmentName = titleEl ? titleEl.innerText.trim().replace(/\s*-\s*XO editing\s*$/i, '').replace(/\s*-\s*Professional standard\s*$/i, '').replace(/[<>:"\/\\|?*]/g, '').trim() : null;
        const clientTagEl = document.querySelector('div[data-testid="issue.views.field.single-line-text.read-view.customfield_10602"]');
        const clientTag = clientTagEl ? clientTagEl.innerText.trim() : null;
        const { year, month, day } = getJiraDate();
        return { assignmentName, clientTag, year, month, day };
    }

    function fetchDeadlineFromDOM() {
        let dlString = null;
        let dlWrapper = document.querySelector('[data-testid*="customfield_10701"]');
        if (!dlWrapper) {
            const wrappers = document.querySelectorAll('[data-component-selector="jira-issue-field-heading-field-wrapper"]');
            for (let w of wrappers) {
                if (w.innerText && w.innerText.includes('Deadline, Post-production')) {
                    dlWrapper = w;
                    break;
                }
            }
        }
        
        if (dlWrapper) {
            const btn = dlWrapper.querySelector('button');
            const timeEl = dlWrapper.querySelector('time');
            if (btn && btn.innerText) dlString = btn.innerText.trim();
            else if (timeEl && timeEl.innerText) dlString = timeEl.innerText.trim();
            else {
                let textLines = dlWrapper.innerText.split('\n').map(l => l.trim()).filter(l => l !== '');
                let dateLine = textLines.find(l => /\d{4}/.test(l) && l !== 'Deadline, Post-production');
                dlString = dateLine ? dateLine : (textLines.length > 0 ? textLines[textLines.length - 1] : null);
            }
        }

        if (!dlString) return null; 
        const deadlineDate = new Date(dlString);
        return isNaN(deadlineDate.getTime()) ? null : deadlineDate;
    }

    function fetchTargetTimeFromDOM() {
        let targetString = null;
        const wrappers = document.querySelectorAll('[data-component-selector="jira-issue-field-heading-field-wrapper"]');
        for (let w of wrappers) {
            if (w.innerText && w.innerText.includes('Target time')) {
                const btn = w.querySelector('button');
                const timeEl = w.querySelector('time');
                if (btn && btn.innerText) targetString = btn.innerText.trim();
                else if (timeEl && timeEl.innerText) targetString = timeEl.innerText.trim();
                else {
                    let textLines = w.innerText.split('\n').map(l => l.trim()).filter(l => l !== '');
                    let dateLine = textLines.find(l => /\d{4}/.test(l) && l !== 'Target time');
                    targetString = dateLine ? dateLine : (textLines.length > 0 ? textLines[textLines.length - 1] : null);
                }
                break;
            }
        }

        if (!targetString) return null;
        const targetDate = new Date(targetString);
        return isNaN(targetDate.getTime()) ? null : targetDate;
    }

    function getRealMinutesLeft() {
        if (!cachedDeadlineDate) cachedDeadlineDate = fetchDeadlineFromDOM();
        if (!cachedDeadlineDate) return null;
        const nowOsloString = new Date().toLocaleString("en-US", { timeZone: "Europe/Oslo" });
        const virtualOsloNow = new Date(nowOsloString);
        return Math.floor((cachedDeadlineDate - virtualOsloNow) / (1000 * 60));
    }

    function isTaskClosed() {
        const statusBtn = document.getElementById('issue.fields.status-view.status-button');
        if (statusBtn && statusBtn.innerText) {
            return statusBtn.innerText.toLowerCase().includes('closed');
        }
        return false;
    }

    // ==========================================
    // 2. CHỨC NĂNG FOLDER & AUTO-FILL
    // ==========================================

    function openFolder(basePath) {
        const { assignmentName, clientTag, year, month, day } = getAssignmentData();
        if (!month) {
            alert(`⚠️ Lỗi: Không thể mở thư mục vì thiếu thông tin THÁNG!`);
            return;
        }
        let pathParts = [basePath];
        if (year) pathParts.push(year);
        pathParts.push(month);
        if (day) pathParts.push(day);
        if (clientTag) pathParts.push(clientTag);
        if (assignmentName) pathParts.push(assignmentName);
        const fullPath = pathParts.join('\\');
        const a = document.createElement('a');
        a.href = "openfolder://" + encodeURIComponent(fullPath);
        a.click();
    }

    window.mervynOpenU = function() { openFolder("U:\\Delivery\\Image Desk Dropbox\\ImageDesk Delivery"); };
    window.mervynOpenZ = function() { openFolder("Z:\\01.Ursin Photo"); };

    window.mervynAutoFill = function() {
        const { assignmentName, clientTag, year, month, day } = getAssignmentData();
        if (!month) {
            alert("⚠️ Lỗi: Không tìm thấy thông tin THÁNG!"); return;
        }
        let pathParts = ["U:\\Delivery\\Image Desk Dropbox\\ImageDesk Delivery"];
        if (year) pathParts.push(year);
        pathParts.push(month);
        if (day) pathParts.push(day);
        if (clientTag) pathParts.push(clientTag);
        if (assignmentName) pathParts.push(assignmentName);
        const path = pathParts.join('\\');

        const editBtn = document.querySelector('button[aria-label="Edit Local Storage"]');
        if (!editBtn) {
            const fieldWrapper = document.querySelector('[data-testid*="customfield_13400"]');
            if (fieldWrapper) {
                const clickableArea = fieldWrapper.querySelector('[role="presentation"]');
                if (clickableArea) clickableArea.click();
            } else return;
        } else {
            editBtn.click();
        }

        setTimeout(() => {
            const editContainer = document.querySelector('[data-testid*="customfield_13400"]');
            if (!editContainer) return;
            const inputField = editContainer.querySelector('input');
            if (inputField) {
                const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
                nativeInputValueSetter.call(inputField, path);
                inputField.dispatchEvent(new Event('input', { bubbles: true }));
                inputField.focus();
                setTimeout(() => {
                    const saveBtn = editContainer.querySelector('button[aria-label="Save"], button[data-testid*="save"]');
                    if (saveBtn) saveBtn.click();
                }, 150);
            }
        }, 300);
    };

    // ==========================================
    // 3. XÂY DỰNG FLOATING PANEL (Nằm ngoài React)
    // ==========================================

    function initFloatingPanel() {
        if (document.getElementById('mervyn-floating-panel')) return;

        const panel = document.createElement('div');
        panel.id = 'mervyn-floating-panel';
        panel.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 30px; /* Chuyển về góc trái dưới, ít đụng chạm giao diện Jira nhất */
            z-index: 999999;
            background: #ffffff;
            border: 1px solid #dfe1e6;
            border-radius: 6px;
            box-shadow: 0 8px 16px -4px rgba(9, 30, 66, 0.25);
            padding: 12px;
            display: flex;
            flex-direction: column;
            gap: 8px;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            width: 200px;
        `;

        panel.innerHTML = `
            <div id="mfp-timer" style="font-size: 14px; font-weight: bold; text-align: center; color: #172B4D; padding: 4px; border-radius: 3px;">
                Đang tải giờ...
            </div>
            <div id="mfp-gap" style="font-size: 12px; font-weight: bold; text-align: center; padding: 4px; border-radius: 3px; display: none;">
            </div>
            <div style="display: flex; gap: 8px; justify-content: center; margin-top: 4px;">
                <button onclick="mervynOpenU()" style="flex: 1; background: #0c66e4; color: white; border: none; padding: 6px; border-radius: 3px; cursor: pointer; font-weight: bold;">U Drive</button>
                <button onclick="mervynOpenZ()" style="flex: 1; background: #22a06b; color: white; border: none; padding: 6px; border-radius: 3px; cursor: pointer; font-weight: bold;">Z Drive</button>
            </div>
            <button onclick="mervynAutoFill()" style="background: #ebecf0; color: #172b4d; border: none; padding: 6px; border-radius: 3px; cursor: pointer; font-weight: 500; display: flex; align-items: center; justify-content: center; gap: 6px;">
                <span>📋</span> Auto-fill Local
            </button>
        `;
        document.body.appendChild(panel);
    }

    function updateFloatingPanel() {
        const panel = document.getElementById('mervyn-floating-panel');
        if (!panel) return;

        // Cập nhật Timer
        const timerEl = document.getElementById('mfp-timer');
        let diffMins = getRealMinutesLeft();
        if (diffMins === null) {
            timerEl.innerText = "No Deadline";
            timerEl.style.background = "transparent";
            timerEl.style.color = "#5E6C84";
        } else {
            let absMins = Math.abs(diffMins);
            let h = Math.floor(absMins / 60);
            let m = absMins % 60;
            let timeText = (h > 0 ? `${h}h ` : "") + `${m}m`;
            
            if (diffMins > 120) {
                timerEl.innerText = `⏳ ${timeText}`;
                timerEl.style.background = "#E3FCEF"; timerEl.style.color = "#006644";
            } else if (diffMins > 60 && diffMins <= 120) {
                timerEl.innerText = `⏱ ${timeText}`;
                timerEl.style.background = "#FFFAE6"; timerEl.style.color = "#FF8B00";
            } else if (diffMins > 0 && diffMins <= 60) {
                timerEl.innerText = `🔥 DUE: ${timeText}`;
                timerEl.style.background = "#FFEBE6"; timerEl.style.color = "#BF2600";
            } else if (diffMins === 0) {
                timerEl.innerText = `🔥 DUE NOW`;
                timerEl.style.background = "#DE350B"; timerEl.style.color = "#FFFFFF";
            } else {
                timerEl.innerText = `✖ OVER: ${timeText}`;
                timerEl.style.background = "#5E6C84"; timerEl.style.color = "#FFFFFF";
            }
        }

        // Cập nhật Gap
        const gapEl = document.getElementById('mfp-gap');
        const targetTime = fetchTargetTimeFromDOM();
        const deadline = fetchDeadlineFromDOM();
        if (!targetTime || !deadline) {
            gapEl.style.display = 'none';
        } else {
            gapEl.style.display = 'block';
            const gapMins = Math.floor((deadline - targetTime) / (1000 * 60));
            let absGap = Math.abs(gapMins);
            let gh = Math.floor(absGap / 60);
            let gm = absGap % 60;
            let gapText = (gapMins < 0 ? "-" : "") + (gh > 0 ? `${gh}h ` : "") + `${gm}m`;

            if (gapMins > 120) {
                gapEl.style.background = "#22A06B"; gapEl.style.color = "#FFFFFF";
            } else if (gapMins > 60 && gapMins <= 120) {
                gapEl.style.background = "#FFC400"; gapEl.style.color = "#172B4D";
            } else if (gapMins > 30 && gapMins <= 60) {
                gapEl.style.background = "#FF8B00"; gapEl.style.color = "#FFFFFF";
            } else {
                gapEl.style.background = "#DE350B"; gapEl.style.color = "#FFFFFF";
            }
            gapEl.innerText = `Gap: ${gapText}`;
        }
    }

    // ==========================================
    // 4. BÁO THỨC & TAB TITLE BLINKER
    // ==========================================

    function setEmojiFavicon(emoji) {
        const canvas = document.createElement('canvas');
        canvas.height = 64; canvas.width = 64;
        const ctx = canvas.getContext('2d');
        ctx.font = '55px sans-serif';
        ctx.fillText(emoji, 0, 50);
        let link = document.querySelector("link[rel*='icon']");
        if (!link) {
            link = document.createElement('link'); link.rel = 'shortcut icon'; document.head.appendChild(link);
        }
        link.type = 'image/x-icon'; link.href = canvas.toDataURL();
    }

    function restoreOriginalFavicon() {
        let link = document.querySelector("link[rel*='icon']");
        if (link) link.href = '/favicon.ico';
    }

    function updateBlinker(emoji, minsLeft) {
        currentEmoji = emoji;
        currentMinsLeft = minsLeft;
        if (!blinkInterval) {
            blinkInterval = setInterval(() => {
                isAltState = !isAltState;
                let cleanTitle = document.title.replace(/^(🟡|🟠|🔴|💥|\[\d+m\]|\s)+/g, '').trim();
                if (isAltState) setEmojiFavicon(currentEmoji);
                else restoreOriginalFavicon();
                document.title = `[${currentMinsLeft}m] ${cleanTitle}`;
            }, 1000); 
        }
    }

    function stopBlinking() {
        if (blinkInterval) {
            clearInterval(blinkInterval); blinkInterval = null; restoreOriginalFavicon();
        }
        document.title = document.title.replace(/^(🟡|🟠|🔴|💥|\[\d+m\]|\s)+/g, '').trim();
    }

    function sendWindowsNotification(minsLeft, emoji) {
        const { assignmentName, clientTag } = getAssignmentData();
        const tagText = clientTag ? `[${clientTag}] ` : "";
        GM_notification({
            title: `${emoji} JIRA WARNING: DEADLINE SẮP TỚI!`,
            text: `Task: ${tagText}${assignmentName}\nThời gian còn lại: ${minsLeft} phút.`,
            timeout: 10000, silent: false   
        });
    }

    function processAlarms(diffMins) {
        if (diffMins === null || diffMins < 0 || diffMins > 60 || isTaskClosed()) {
            if (currentAlertLevel !== 0) {
                stopBlinking(); currentAlertLevel = 0; notifiedLevel = 0;
            }
            return; 
        }
        const assigneeField = document.querySelector('[data-testid="issue.views.field.user.assignee"]');
        const isMervyn = assigneeField && assigneeField.innerText.includes(TARGET_ASSIGNEE);
        let newLevel = 0; let newEmoji = ''; 
        if (diffMins <= 10) { newLevel = 3; newEmoji = '🔴'; }
        else if (diffMins <= 30) { newLevel = 2; newEmoji = '🟠'; }
        else if (diffMins <= 60) { newLevel = 1; newEmoji = '🟡'; }

        if (currentAlertLevel !== newLevel) {
            updateBlinker(newEmoji, diffMins); currentAlertLevel = newLevel;
        } else { currentMinsLeft = diffMins; }

        if (isMervyn) {
            if (notifiedLevel !== newLevel) {
                sendWindowsNotification(diffMins, newEmoji); notifiedLevel = newLevel;
            }
        } else { notifiedLevel = newLevel; }
    }

    // ==========================================
    // 5. MAIN BACKGROUND LOOP (An toàn tuyệt đối)
    // ==========================================

    setInterval(() => {
        try {
            if (location.href !== currentUrl) {
                currentUrl = location.href;
                cachedDeadlineDate = null;
                stopBlinking();
                currentAlertLevel = 0;
                notifiedLevel = 0;
            }

            if (!location.pathname.includes('/browse/')) {
                const panel = document.getElementById('mervyn-floating-panel');
                if (panel) panel.style.display = 'none'; // Ẩn panel nếu không ở trang chi tiết Task
                return;
            }

            // Đảm bảo Panel luôn tồn tại và hiển thị khi vào Task
            initFloatingPanel();
            const panel = document.getElementById('mervyn-floating-panel');
            if (panel) panel.style.display = 'flex';

            let diffMins = getRealMinutesLeft();
            processAlarms(diffMins);
            updateFloatingPanel(); 
            
        } catch (error) {
            console.log("Jira Script Pro - Có lỗi nhẹ nhưng đã được cách ly:", error);
        }
    }, 1500); 

})();
