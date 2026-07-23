// ==UserScript==
// @name         Jira Folder Opener & Deadline Pro (Final)
// @namespace    http://tampermonkey.net/
// @version      6.12
// @description  Bản 6.12: Cơ chế Tàng Hình Toàn Phần & Cooldown an toàn chống Crash React.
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
    
    // Biến đếm ngược thời gian chờ an toàn
    let editCooldownTicks = 0; 

    // ==========================================
    // 1. CÁC HÀM XỬ LÝ LẤY DỮ LIỆU & KIỂM TRA TRẠNG THÁI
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

    function isUserEditing() {
        const active = document.activeElement;
        const isTyping = active && (
            active.tagName === 'INPUT' || 
            active.tagName === 'TEXTAREA' || 
            active.isContentEditable || 
            active.closest('[role="textbox"]')
        );
        const hasSaveBtn = document.querySelector('button[aria-label="Save"], button[aria-label="Save comment"], [data-testid*="edit-view"]') !== null;
        return isTyping || hasSaveBtn;
    }

    // Hàm xóa toàn bộ nút do mình tạo ra
    function removeAllInjectedElements() {
        const ids = ['btn-open-delivery-folder', 'btn-open-ursin-folder', 'mervyn-top-timer', 'mervyn-time-gap', 'mervyn-paste-icon'];
        ids.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.remove();
        });
    }

    // ==========================================
    // 2. TÍNH NĂNG ĐIỀN TỰ ĐỘNG (AUTO-FILL)
    // ==========================================

    function fillLocalStorage() {
        const { assignmentName, clientTag, year, month, day } = getAssignmentData();
        if (!assignmentName || !year || !month || !day || !clientTag) {
            alert("⚠️ Không đủ thông tin (Name, Tag, Date) để tạo link U Drive!");
            return;
        }
        
        const path = `U:\\Delivery\\Image Desk Dropbox\\ImageDesk Delivery\\${year}\\${month}\\${day}\\${clientTag}\\${assignmentName}`;

        const editBtn = document.querySelector('button[aria-label="Edit Local Storage"]');
        if (!editBtn) {
            const fieldWrapper = document.querySelector('[data-testid*="customfield_13400"]');
            if (fieldWrapper) {
                const clickableArea = fieldWrapper.querySelector('[role="presentation"]');
                if (clickableArea) clickableArea.click();
            } else {
                return;
            }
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
    }

    function injectPasteIcon() {
        if (document.getElementById('mervyn-paste-icon')) return;

        const headings = document.querySelectorAll('[data-component-selector="jira-issue-field-heading-field-wrapper"]');
        let lsWrapper = null;
        for (let w of headings) {
            if (w.innerText && w.innerText.includes('Local Storage')) {
                lsWrapper = w;
                break;
            }
        }

        if (lsWrapper) {
            const icon = document.createElement('span');
            icon.id = 'mervyn-paste-icon';
            icon.innerHTML = '📋';
            icon.style.cssText = `
                cursor: pointer; 
                margin-left: 8px; 
                font-size: 15px; 
                vertical-align: middle;
                transition: transform 0.1s ease-in-out;
            `;
            icon.title = 'Double-click để Auto-fill đường dẫn U Drive';
            
            icon.onmouseover = () => icon.style.transform = 'scale(1.2)';
            icon.onmouseout = () => icon.style.transform = 'scale(1)';
            icon.ondblclick = () => fillLocalStorage();

            lsWrapper.appendChild(icon);
        }
    }

    // ==========================================
    // 3. GIAO DIỆN & NÚT BẤM
    // ==========================================

    function openFolder(basePath) {
        const { assignmentName, clientTag, year, month, day } = getAssignmentData();
        if (!assignmentName || !year || !month || !day || !clientTag) return;
        const fullPath = `${basePath}\\${year}\\${month}\\${day}\\${clientTag}\\${assignmentName}`;
        const a = document.createElement('a');
        a.href = "openfolder://" + encodeURIComponent(fullPath);
        a.click();
    }

    function createToolButton(id, iconHtml, title, onClickHandler) {
        const btn = document.createElement('button');
        btn.id = id;
        btn.innerHTML = iconHtml; 
        btn.title = title;
        btn.style.cssText = `
            background: transparent;
            border: none;
            border-radius: 3px;
            padding: 0 4px;
            margin-right: 4px;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            height: 32px;
            transition: background 0.1s ease-out;
        `;
        btn.onmouseover = () => btn.style.background = 'rgba(9, 30, 66, 0.08)';
        btn.onmouseout = () => btn.style.background = 'transparent';
        btn.onclick = onClickHandler;
        return btn;
    }

    function injectFolderButtons() {
        if (document.getElementById('btn-open-delivery-folder')) return;
        let targetBtn = document.querySelector('[data-testid="issue-field.security-level.ui.security-level-view.menu-item.button"]');
        if (!targetBtn) targetBtn = document.querySelector('button[aria-label="Share"], [data-testid="issue.views.issue-base.foundation.share.share-button.button"]');
        if (!targetBtn || !targetBtn.parentElement) return; 

        const iconU = '<span style="background-color: #0c66e4; color: white; font-size: 13px; font-family: sans-serif; font-weight: bold; padding: 2px 7px; border-radius: 3px;">U</span>';
        const iconZ = '<span style="background-color: #22a06b; color: white; font-size: 13px; font-family: sans-serif; font-weight: bold; padding: 2px 7px; border-radius: 3px;">Z</span>';

        const btnDelivery = createToolButton('btn-open-delivery-folder', iconU, 'Open Delivery (U:)', () => openFolder("U:\\Delivery\\Image Desk Dropbox\\ImageDesk Delivery"));
        const btnUrsin = createToolButton('btn-open-ursin-folder', iconZ, 'Open Ursin Photo (Z:)', () => openFolder("Z:\\01.Ursin Photo"));

        targetBtn.parentElement.insertBefore(btnDelivery, targetBtn);
        targetBtn.parentElement.insertBefore(btnUrsin, targetBtn);
    }

    function injectTopTimer() {
        if (document.getElementById('mervyn-top-timer')) return;

        let rovoContainer = document.querySelector('[data-testid="atlassian-navigation.ui.conversation-assistant.app-navigation-ai-mate"]');
        if (!rovoContainer) {
            let bellBtn = document.querySelector('[data-testid="atlassian-navigation--notifications-button"]');
            if (bellBtn) rovoContainer = bellBtn.parentElement;
        }
        if (!rovoContainer || !rovoContainer.parentElement) return;

        const timerContainer = document.createElement('div');
        timerContainer.id = 'mervyn-top-timer';
        timerContainer.style.cssText = `
            display: inline-flex;
            align-items: center;
            justify-content: center;
            margin-right: 12px;
            height: 32px;
        `;
        
        rovoContainer.parentElement.insertBefore(timerContainer, rovoContainer);
    }

    function updateTopTimerUI(diffMins) {
        let timerEl = document.getElementById('mervyn-top-timer');
        if (!timerEl) return;
        if (diffMins === null) { timerEl.innerHTML = ''; return; }

        let absMins = Math.abs(diffMins);
        let h = Math.floor(absMins / 60);
        let m = absMins % 60;
        let timeText = (h > 0 ? `${h}h ` : "") + `${m}m`;
        let baseCSS = "display: inline-flex; align-items: center; font-size: 14px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-weight: 600; padding: 0 10px; border-radius: 3px; height: 26px; letter-spacing: 0.3px;";

        if (diffMins > 120) {
            timerEl.innerHTML = `<span style="${baseCSS} background: #22A06B; color: #FFFFFF;">⏳ ${timeText}</span>`;
        } else if (diffMins > 60 && diffMins <= 120) {
            timerEl.innerHTML = `<span style="${baseCSS} background: #FF991F; color: #172B4D;">⏱ ${timeText}</span>`;
        } else if (diffMins > 0 && diffMins <= 60) {
            timerEl.innerHTML = `<span style="${baseCSS} background: #DE350B; color: #FFFFFF;">🔥 ${timeText}</span>`;
        } else if (diffMins === 0) {
            timerEl.innerHTML = `<span style="${baseCSS} background: #DE350B; color: #FFFFFF;">🔥 DUE NOW</span>`;
        } else {
            timerEl.innerHTML = `<span style="${baseCSS} background: #5E6C84; color: #FFFFFF;">✖ OVER: ${timeText}</span>`;
        }
    }

    function updateTimeGap() {
        const wrappers = document.querySelectorAll('[data-component-selector="jira-issue-field-heading-field-wrapper"]');
        let targetTimeWrapper = null;
        let deadlineWrapper = null;
        
        for (let w of wrappers) {
            if (w.innerText && w.innerText.includes('Target time')) targetTimeWrapper = w;
            if (w.innerText && w.innerText.includes('Deadline, Post-production')) deadlineWrapper = w;
        }

        if (!targetTimeWrapper || !deadlineWrapper) return;

        let gapDiv = document.getElementById('mervyn-time-gap');
        if (!gapDiv) {
            gapDiv = document.createElement('div');
            gapDiv.id = 'mervyn-time-gap';
            if (targetTimeWrapper.nextSibling) {
                targetTimeWrapper.parentElement.insertBefore(gapDiv, targetTimeWrapper.nextSibling);
            } else {
                targetTimeWrapper.parentElement.appendChild(gapDiv);
            }
        }

        const targetTime = fetchTargetTimeFromDOM();
        const deadline = fetchDeadlineFromDOM();

        if (!targetTime || !deadline) {
            gapDiv.style.display = 'none';
            return;
        } else {
            gapDiv.style.display = 'inline-block';
        }

        const diffMins = Math.floor((deadline - targetTime) / (1000 * 60));
        let absMins = Math.abs(diffMins);
        let h = Math.floor(absMins / 60);
        let m = absMins % 60;
        let timeText = (diffMins < 0 ? "-" : "") + (h > 0 ? `${h}h ` : "") + `${m}m`;

        let bgColor = "";
        let textColor = "#FFFFFF"; 

        if (diffMins > 120) {
            bgColor = "#22A06B"; 
        } else if (diffMins > 60 && diffMins <= 120) {
            bgColor = "#FFC400"; 
            textColor = "#172B4D"; 
        } else if (diffMins > 30 && diffMins <= 60) {
            bgColor = "#FF8B00"; 
        } else {
            bgColor = "#DE350B"; 
        }

        gapDiv.style.cssText = `
            margin: 6px 0 12px 0; 
            padding: 3px 8px;
            border-radius: 3px;
            background-color: ${bgColor};
            color: ${textColor};
            font-size: 12px; 
            font-weight: bold;
            display: inline-block;
            box-shadow: 0 1px 2px rgba(0,0,0,0.1);
        `;
        gapDiv.innerHTML = `⏱ Gap: ${timeText}`;
    }

    // ==========================================
    // 4. CÁC HÀM ALARMER (NHÁY TAB & POPUP)
    // ==========================================

    function setEmojiFavicon(emoji) {
        const canvas = document.createElement('canvas');
        canvas.height = 64; canvas.width = 64;
        const ctx = canvas.getContext('2d');
        ctx.font = '55px sans-serif';
        ctx.fillText(emoji, 0, 50);

        let link = document.querySelector("link[rel*='icon']");
        if (!link) {
            link = document.createElement('link');
            link.rel = 'shortcut icon';
            document.head.appendChild(link);
        }
        link.type = 'image/x-icon';
        link.href = canvas.toDataURL();
    }

    function restoreOriginalFavicon() {
        let link = document.querySelector("link[rel*='icon']");
        if (link) link.href = '/favicon.ico';
    }

    function updateBlinker(emoji, minsLeft) {
        currentEmoji = emoji;
        currentMinsLeft = minsLeft;
        
        if (!blinkInterval) {
            const baseTitle = document.title.replace(/^(🟡|🟠|🔴|💥|\[.*?\])\s*/g, '');
            blinkInterval = setInterval(() => {
                isAltState = !isAltState;
                if (isAltState) {
                    setEmojiFavicon(currentEmoji);
                    document.title = `${currentEmoji} [${currentMinsLeft}m] ${baseTitle}`;
                } else {
                    restoreOriginalFavicon();
                    document.title = baseTitle;
                }
            }, 1000); 
        }
    }

    function stopBlinking() {
        if (blinkInterval) {
            clearInterval(blinkInterval);
            blinkInterval = null;
            restoreOriginalFavicon();
            if (document.title.match(/^(🟡|🟠|🔴|💥)/)) {
                document.title = document.title.replace(/^(🟡|🟠|🔴|💥|\[.*?\])\s*/g, '');
            }
        }
    }

    function sendWindowsNotification(minsLeft, emoji) {
        const { assignmentName, clientTag } = getAssignmentData();
        const tagText = clientTag ? `[${clientTag}] ` : "";
        GM_notification({
            title: `${emoji} JIRA WARNING: DEADLINE SẮP TỚI!`,
            text: `Task: ${tagText}${assignmentName}\nThời gian còn lại: ${minsLeft} phút.`,
            timeout: 10000, 
            silent: false   
        });
    }

    function processAlarms(diffMins) {
        if (diffMins === null || diffMins < 0 || diffMins > 60 || isTaskClosed()) {
            if (currentAlertLevel !== 0) {
                stopBlinking();
                currentAlertLevel = 0;
                notifiedLevel = 0;
            }
            return; 
        }

        const assigneeField = document.querySelector('[data-testid="issue.views.field.user.assignee"]');
        const isMervyn = assigneeField && assigneeField.innerText.includes(TARGET_ASSIGNEE);
        const shouldNotify = isMervyn;

        let newLevel = 0;
        let newEmoji = ''; 
        
        if (diffMins <= 10) { newLevel = 3; newEmoji = '🔴'; }
        else if (diffMins <= 30) { newLevel = 2; newEmoji = '🟠'; }
        else if (diffMins <= 60) { newLevel = 1; newEmoji = '🟡'; }

        if (currentAlertLevel !== newLevel) {
            updateBlinker(newEmoji, diffMins);
            currentAlertLevel = newLevel;
        } else {
            currentMinsLeft = diffMins; 
        }

        if (shouldNotify) {
            if (notifiedLevel !== newLevel) {
                sendWindowsNotification(diffMins, newEmoji);
                notifiedLevel = newLevel;
            }
        } else {
            notifiedLevel = newLevel; 
        }
    }

    // ==========================================
    // 5. MAIN BACKGROUND LOOP
    // ==========================================

    setInterval(() => {
        if (location.href !== currentUrl) {
            currentUrl = location.href;
            cachedDeadlineDate = null;
            stopBlinking();
            currentAlertLevel = 0;
            notifiedLevel = 0;
            editCooldownTicks = 0; 
        }

        if (!location.pathname.includes('/browse/')) return;

        // KIỂM TRA TOÀN DIỆN: Đang gõ phím hoặc Jira đang Load (spinner)
        if (isUserEditing()) {
            removeAllInjectedElements();
            // Kích hoạt thời gian làm lạnh (cooldown = 2 nhịp loop = khoảng 6 giây)
            editCooldownTicks = 2; 
            
            // Xử lý báo thức chạy ngầm không ảnh hưởng giao diện
            let diffMins = getRealMinutesLeft();
            processAlarms(diffMins);
            return; 
        }

        // Nếu vừa rời khỏi chế độ gõ phím, nín thở chờ hết Cooldown mới hiển thị nút
        if (editCooldownTicks > 0) {
            editCooldownTicks--;
            let diffMins = getRealMinutesLeft();
            processAlarms(diffMins);
            return;
        }

        // Hết thời gian chờ an toàn -> Dựng lại toàn bộ giao diện
        injectFolderButtons();
        injectTopTimer();
        injectPasteIcon(); 
        updateTimeGap(); 
        
        let diffMins = getRealMinutesLeft();
        updateTopTimerUI(diffMins);
        processAlarms(diffMins);
        
    }, 3000);

})();
