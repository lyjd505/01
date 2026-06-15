document.addEventListener('DOMContentLoaded', function () {

    // ============================
    // 1. 实时时钟（每秒更新）
    // ============================
    function updateClock() {
        const now = new Date();
        const timeStr = now.toLocaleTimeString('zh-CN', { hour12: false });
        const dateStr = now.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' });
        const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
        const weekStr = weekDays[now.getDay()];

        const clockTime = document.getElementById('clockTime');
        const clockDate = document.getElementById('clockDate');
        if (clockTime) clockTime.textContent = timeStr;
        if (clockDate) clockDate.textContent = dateStr + ' ' + weekStr;
    }
    setInterval(updateClock, 1000);
    updateClock();

    // ============================
    // 2. 倒计时（目标：2026年7月5日 00:00:00）
    // ============================
    const targetDate = new Date('2026-07-05T00:00:00').getTime();

    function updateCountdown() {
        const now = Date.now();
        const diff = targetDate - now;
        const mainEl = document.getElementById('countdownMain');
        const inlineEl = document.getElementById('countdownInline');

        if (diff <= 0) {
            if (mainEl) mainEl.textContent = '开营在即！';
            if (inlineEl) inlineEl.textContent = '开营在即！';
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        if (mainEl) {
            mainEl.textContent = days + ' 天 ' + hours + ' 时 ' + minutes + ' 分 ' + seconds + ' 秒';
        }
        if (inlineEl) {
            inlineEl.textContent = '距开营还有 ' + days + '天' + hours + '时' + minutes + '分' + seconds + '秒';
        }
    }
    setInterval(updateCountdown, 1000);
    updateCountdown();

    // ============================
    // 3. 课程数据（7/14/21/28天营）
    // ============================
    const campData = {
        '7day': [
            { day: '第1天', title: '入营报到 · 开营仪式', desc: '学员报到、分配宿舍、发放装备、开营仪式、军营纪律宣讲、内务整理教学。' },
            { day: '第2天', title: '队列训练 · 军姿塑形', desc: '军事队列基础训练、站军姿、走齐步、立正稍息跨立，塑造军人气质。下午训练结束后安排学生作业辅导时间，专职老师辅导完成暑假作业。' },
            { day: '第3天', title: '军体拳 · 体能强化', desc: '军体拳基础动作教学、俯卧撑、仰卧起坐、跑步等体能强化训练。融入初中体考基础训练内容，帮助孩子提前适应体考项目。' },
            { day: '第4天', title: '野外生存 · 真人CS', desc: '野外定向越野、搭建庇护所、真人CS红蓝对抗，体验战术协作。' },
            { day: '第5天', title: '游泳课程 · 防溺水教育', desc: '专业游泳教学、防溺水知识讲解、溺水自救与互救技能训练，掌握水中求生本领。' },
            { day: '第6天', title: '国防教育 · 射击体验', desc: '参观国防教育展厅、武器装备讲解、激光射击体验、VR应急科普。' },
            { day: '第7天', title: '感恩教育 · 荣誉授勋', desc: '感恩教育课程、写给父母的一封信、才艺展示、篝火晚会联欢、综合汇报表演、颁发结业证书与勋章。' }
        ],
        '14day': [
            { day: '第1-2天', title: '适应期 · 军营融入', desc: '报到入营、开营仪式、内务整理、队列基础、军营规章制度适应。' },
            { day: '第3-4天', title: '基础期 · 军姿队列+作业辅导', desc: '军姿定型、队列会操、敬礼礼毕、军体拳前三式、体能基础训练。每日训练结束后安排专职老师辅导完成暑假作业，养成自律学习习惯。' },
            { day: '第5-6天', title: '技能期 · 拳术体能+体考训练', desc: '军体拳完整教学、擒敌基础、爆发力训练、耐力跑、战术匍匐。融入初中体考专项训练，针对中考体育项目进行系统强化。' },
            { day: '第7-8天', title: '游泳课程 · 防溺水特训', desc: '专业游泳技能培训、防溺水安全教育、溺水自救与互救实操、水中体能训练。' },
            { day: '第9-10天', title: '野外期 · 生存挑战', desc: '野外生存技能、定向越野、搭建帐篷、真人CS对抗、野外拉练。' },
            { day: '第11-12天', title: '协作期 · 团队拓展', desc: '团队破冰、信任背摔、毕业墙、挑战150秒、培养协作与领导力。' },
            { day: '第13-14天', title: '蜕变期 · 综合授勋', desc: '全科目综合演练、家长观摩汇报、评选标兵、感恩教育、颁发勋章、结营返程。' }
        ],
        '21day': [
            { day: '第1-3天', title: '第一阶段：军营适应', desc: '入营报到、开营仪式、内务整理、队列基础、军营纪律、体能摸底。' },
            { day: '第4-6天', title: '第二阶段：基础训练+体考入门', desc: '军姿定型、队列会操、军体拳教学、体能强化、战术基础动作。系统融入初中体考基础训练，为中考体育打下扎实基础。' },
            { day: '第7-9天', title: '第三阶段：技能提升+作业辅导', desc: '擒敌拳、野外生存、定向越野、真人CS、射击体验、战场救护。每日晚间安排专职老师辅导暑假作业，巩固学习成果。' },
            { day: '第10-12天', title: '第四阶段：游泳防溺水', desc: '专业游泳技能培训、防溺水专项教育、溺水自救互救演练、水中耐力训练、考取游泳技能证书。' },
            { day: '第13-15天', title: '第五阶段：野外历练', desc: '野外拉练、徒步行军、露营体验、篝火晚会、野外炊事、夜行军。' },
            { day: '第16-18天', title: '第六阶段：心智成长', desc: '心理辅导、情绪管理、感恩教育、演讲训练、领导力课程、团队拓展。' },
            { day: '第19-21天', title: '第七阶段：荣誉结营', desc: '成果汇报、家长观摩、荣誉授衔、颁发精英证书与定制纪念品、返程。' }
        ],
        '28day': [
            { day: '第1-4天', title: '第一阶段：军营熔炼', desc: '全封闭适应、内务标兵评比、队列基础、军姿定型、军营文化学习。' },
            { day: '第5-8天', title: '第二阶段：拳术体能+体考强化', desc: '军体拳完整掌握、擒敌拳、体能突破、耐力训练、战术动作规范。系统开展初中体考强化训练，针对中考体育各项目制定专属训练计划，提升体能成绩。' },
            { day: '第9-12天', title: '第三阶段：野外生存+作业辅导', desc: '野外生存全技能、定向越野、露营拉练、真人CS战术对抗、射击体验。晚间安排专职老师辅导暑假作业，兼顾训练与学习两不误。' },
            { day: '第13-16天', title: '第四阶段：游泳防溺水', desc: '系统游泳技能培训、防溺水专项教育、深水区求生训练、水中救援演练、考取游泳技能证书。' },
            { day: '第17-20天', title: '第五阶段：团队拓展', desc: '高阶团队拓展、领导力训练、角色扮演、项目管理、野外炊事协作。' },
            { day: '第21-24天', title: '第六阶段：心智蜕变', desc: '抗挫折训练、心理辅导、感恩教育、公开演讲、目标管理、习惯养成。' },
            { day: '第25-28天', title: '第七阶段：精英授勋', desc: '全科目总汇演、家长检阅、精英授衔、颁发精英证书与定制纪念品、返程。' }
        ]
    };

    // ============================
    // 4. 渲染时间轴函数
    // ============================
    function renderTimeline(campKey) {
        const timeline = document.getElementById('timeline');
        if (!timeline) return;
        const data = campData[campKey] || [];
        timeline.innerHTML = data.map(function (item, index) {
            return '<div class="timeline-item">' +
                '<div class="timeline-dot"></div>' +
                '<div class="timeline-content">' +
                    '<div class="timeline-day">' + item.day + '</div>' +
                    '<div class="timeline-title">' + item.title + '</div>' +
                    '<div class="timeline-desc">' + item.desc + '</div>' +
                '</div>' +
            '</div>';
        }).join('');
    }

    // ============================
    // 5. 营期切换标签事件
    // ============================
    const tabs = document.querySelectorAll('.camp-tab');
    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            tabs.forEach(function (t) { t.classList.remove('active'); });
            this.classList.add('active');
            renderTimeline(this.dataset.camp);
        });
    });
    // 默认渲染当前激活的营期
    const activeTab = document.querySelector('.camp-tab.active');
    if (activeTab) {
        renderTimeline(activeTab.dataset.camp);
    }

    // ============================
    // 6. 表单提交处理（跳转腾讯问卷）
    // ============================
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function (e) {
            // 保留原表单的验证提示
            showToast('正在跳转到腾讯问卷报名页面，请在新页面填写完整信息...');
        });
    }

    // ============================
    // 7. FAQ手风琴展开/收起
    // ============================
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(function (item) {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', function () {
                const isOpen = item.classList.contains('active');
                // 同一时间只展开一个
                faqItems.forEach(function (i) {
                    i.classList.remove('active');
                });
                if (!isOpen) {
                    item.classList.add('active');
                }
            });
        }
    });

    // ============================
    // 8. 移动端菜单切换
    // ============================
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function () {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (icon) {
                if (navLinks.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    }

    // ============================
    // 9. 平滑滚动（所有锚点链接）
    // ============================
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                // 点击后关闭移动端菜单
                if (navLinks) {
                    navLinks.classList.remove('active');
                }
                const icon = mobileMenuBtn ? mobileMenuBtn.querySelector('i') : null;
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    });

    // ============================
    // 10. 导航栏滚动效果（阴影变化）
    // ============================
    const navbar = document.getElementById('navbar');
    function handleNavbarScroll() {
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    }
    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll();

    // ============================
    // 11. 返回顶部按钮
    // ============================
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ============================
    // 12. 分享功能
    // ============================
    const shareWechat = document.getElementById('shareWechat');
    const shareLink = document.getElementById('shareLink');

    function copyCurrentUrl() {
        const url = window.location.href;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).then(function () {
                showToast('链接已复制，请发送给微信好友');
            }).catch(function () {
                fallbackCopyText(url);
            });
        } else {
            fallbackCopyText(url);
        }
    }

    function fallbackCopyText(text) {
        var textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        textarea.style.top = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        try {
            var successful = document.execCommand('copy');
            if (successful) {
                showToast('链接已复制，请发送给微信好友');
            } else {
                showToast('复制失败，请手动复制链接');
            }
        } catch (err) {
            showToast('复制失败，请手动复制链接');
        }
        document.body.removeChild(textarea);
    }

    if (shareWechat) shareWechat.addEventListener('click', copyCurrentUrl);
    if (shareLink) shareLink.addEventListener('click', copyCurrentUrl);

    // ============================
    // 13. Toast提示框显示函数
    // ============================
    function showToast(message) {
        const toast = document.getElementById('toast');
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(function () {
            toast.classList.remove('show');
        }, 3000);
    }

    // ============================
    // 15. 滚动入场动画（IntersectionObserver）
    // ============================
    const scrollObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, { root: null, rootMargin: '0px', threshold: 0.1 });

    const scrollElements = document.querySelectorAll(
        '.section, .card, .gallery-item, .stat-card, .pricing-card, .safety-card, ' +
        '.faq-item, .review-card, .achievement-card, .timeline-item, .contact-item, ' +
        '.honor-item, .discount-item, .stat-item, .form-card, .map-section, .official-link'
    );
    scrollElements.forEach(function (el) {
        el.classList.add('animate-on-scroll');
        scrollObserver.observe(el);
    });

    // ============================
    // 16. 数字递增动画
    // ============================
    function animateNumber(element, target, suffix, duration) {
        const start = 0;
        const startTime = performance.now();
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // easeOutCubic
            const ease = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (target - start) * ease);
            element.textContent = current + suffix;
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = target + suffix;
            }
        }
        requestAnimationFrame(update);
    }

    const numberObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                const el = entry.target;
                const text = el.textContent.trim();
                // 匹配数字+后缀格式，如 "60000+", "10年", "95%", "6项"
                const match = text.match(/^([0-9,]+)(.*)$/);
                if (match) {
                    const numStr = match[1].replace(/,/g, '');
                    const num = parseInt(numStr, 10);
                    const suffix = match[2];
                    if (!isNaN(num) && num > 0) {
                        animateNumber(el, num, suffix, 2000);
                    } else if (!isNaN(num)) {
                        // 0 也需要动画（从0到0）
                        el.textContent = num + suffix;
                    }
                }
                numberObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-number').forEach(function (el) {
        numberObserver.observe(el);
    });
    document.querySelectorAll('.stat-num').forEach(function (el) {
        numberObserver.observe(el);
    });

    // ============================
    // 17. 音乐播放器（只保留强军战歌，自动播放）
    // ============================
    (function initMusicPlayer() {
        const audio = document.getElementById('musicAudio');
        const toggleBtn = document.getElementById('musicToggle');
        const panel = document.getElementById('musicPanel');
        const closeBtn = document.getElementById('musicClose');
        const playBtn = document.getElementById('musicPlay');
        const playIcon = document.getElementById('musicPlayIcon');
        const songNameEl = document.getElementById('musicSongName');
        const statusEl = document.getElementById('musicStatus');
        const progressBar = document.getElementById('musicProgressBar');
        const progressFill = document.getElementById('musicProgressFill');
        const volumeInput = document.getElementById('musicVolume');
        const volumeIcon = document.getElementById('musicVolumeIcon');
        const listEl = document.getElementById('musicList');
        const toggleIcon = document.getElementById('musicToggleIcon');
        const waveEl = document.getElementById('musicWave');

        if (!audio) return;

        // 只保留强军战歌
        const song = { name: '强军战歌', file: 'music/junge/强军战歌.mp3' };
        let isPlaying = false;

        function loadSong() {
            audio.src = song.file;
            if (songNameEl) songNameEl.textContent = song.name;
        }

        function play() {
            if (!audio.src || audio.src === window.location.href) {
                loadSong();
            }
            var promise = audio.play();
            if (promise && typeof promise.then === 'function') {
                promise.then(function () {
                    isPlaying = true;
                    updatePlayState();
                }).catch(function () {
                    isPlaying = false;
                    updatePlayState();
                });
            } else {
                isPlaying = true;
                updatePlayState();
            }
        }

        function pause() {
            audio.pause();
            isPlaying = false;
            updatePlayState();
        }

        function togglePlay() {
            if (isPlaying) {
                pause();
            } else {
                play();
            }
        }

        function updatePlayState() {
            if (playIcon) {
                playIcon.classList.remove('fa-play', 'fa-pause');
                playIcon.classList.add(isPlaying ? 'fa-pause' : 'fa-play');
            }
            if (toggleIcon) {
                toggleIcon.classList.remove('fa-play', 'fa-pause');
                toggleIcon.classList.add(isPlaying ? 'fa-pause' : 'fa-music');
            }
            if (toggleBtn) toggleBtn.classList.toggle('playing', isPlaying);
            if (waveEl) waveEl.classList.toggle('active', isPlaying);
            if (statusEl) statusEl.textContent = isPlaying ? '正在播放' : '已暂停';
        }

        // 事件监听
        if (toggleBtn) {
            toggleBtn.addEventListener('click', function () {
                panel.classList.toggle('open');
            });
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', function () {
                panel.classList.remove('open');
            });
        }

        if (playBtn) {
            playBtn.addEventListener('click', function () {
                togglePlay();
            });
        }

        // 进度条
        if (audio) {
            audio.addEventListener('timeupdate', function () {
                if (audio.duration && progressFill) {
                    var pct = (audio.currentTime / audio.duration) * 100;
                    progressFill.style.width = pct + '%';
                }
            });

            audio.addEventListener('ended', function () {
                audio.currentTime = 0;
                play();
            });

            audio.addEventListener('error', function () {
                isPlaying = false;
                updatePlayState();
                if (songNameEl) songNameEl.textContent = '无法播放';
                if (statusEl) statusEl.textContent = '请检查音乐文件是否存在';
            });
        }

        if (progressBar) {
            progressBar.addEventListener('click', function (e) {
                if (!audio.duration) return;
                var rect = progressBar.getBoundingClientRect();
                var x = e.clientX - rect.left;
                var pct = x / rect.width;
                audio.currentTime = pct * audio.duration;
            });
        }

        // 音量
        if (volumeInput) {
            audio.volume = 0.5;
            volumeInput.addEventListener('input', function () {
                audio.volume = volumeInput.value / 100;
                if (volumeIcon) {
                    if (audio.volume === 0) {
                        volumeIcon.className = 'fa fa-volume-off';
                    } else if (audio.volume < 0.5) {
                        volumeIcon.className = 'fa fa-volume-down';
                    } else {
                        volumeIcon.className = 'fa fa-volume-up';
                    }
                }
            });
        }

        // 点击页面其他地方关闭面板
        document.addEventListener('click', function (e) {
            if (!panel || !toggleBtn) return;
            if (!panel.contains(e.target) && !toggleBtn.contains(e.target)) {
                panel.classList.remove('open');
            }
        });

        // 初始化
        loadSong();
        if (listEl) {
            listEl.innerHTML = '<div class="music-list-item active"><i class="fa fa-volume-up"></i><span>强军战歌</span></div>';
        }

        // 页面加载后自动播放
        // 尝试立即播放（浏览器可能阻止，用户交互后会再次尝试）
        function attemptAutoPlay() {
            var promise = audio.play();
            if (promise && typeof promise.then === 'function') {
                promise.then(function () {
                    isPlaying = true;
                    updatePlayState();
                }).catch(function () {
                    // 浏览器阻止自动播放，等待用户交互
                });
            }
        }

        // 页面加载后尝试播放
        setTimeout(attemptAutoPlay, 500);

        // 用户首次点击页面后再次尝试播放
        document.addEventListener('click', function autoPlayHandler() {
            if (!isPlaying) {
                play();
            }
            document.removeEventListener('click', autoPlayHandler);
        }, { once: true });
    })();

});