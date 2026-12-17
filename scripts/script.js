document.addEventListener('DOMContentLoaded', () => {
    const loadoutData = {
        mask: {
            category: 'ЭКИПИРОВКА // ЗАЩИТА ЛИЧНОСТИ',
            title: 'Тактическая балаклава с принтом черепа',
            desc: 'Огнеупорная маска из смесового волокна с индивидуальным костяным принтом. Обеспечивает полную анонимность оперативника.',
            stealth: '98%',
            acc: '90%',
            img: 'assets/mask.jpg',
            fallback: 'https://unsplash.com'
        },
        rifle: {
            category: 'ОСНОВНОЕ ВООРУЖЕНИЕ // КАЛИБР 5.56x45',
            title: 'Штурмовая винтовка M4A1 (Модифицированная)',
            desc: 'Карабин с тактическим глушителем, голографическим прицелом и лазерным целеуказателем для бесшумных ночных операций.',
            stealth: '88%',
            acc: '95%',
            img: 'assets/rifle.jpg',
            fallback: 'https://unsplash.com'
        },
        headset: {
            category: 'СРЕДСТВА СВЯЗИ // ЗАЩИЩЕННЫЙ КАНАЛ',
            title: 'Тактическая гарнитура Peltor ComTac',
            desc: 'Активные шумоподавляющие наушники с шифрованным каналом связи ОТГ-141. Усиливают тихие шаги противника.',
            stealth: '92%',
            acc: '96%',
            img: 'assets/headset.jpg',
            fallback: 'https://unsplash.com'
        }
    };

    const loadoutContainer = document.getElementById('loadoutContainer');

    function renderLoadout(key) {
        const item = loadoutData[key];

        if (!loadoutContainer || !item) return;

        loadoutContainer.innerHTML = `
            <div class="loadout__info">
                <span class="meta-tag">${item.category}</span>
                <h3 class="loadout__title">${item.title}</h3>
                <p class="loadout__desc">${item.desc}</p>
                <div class="stats">
                    <div class="stat-item">
                        <span>СКРЫТНОСТЬ: <b>${item.stealth}</b></span>
                        <div class="stat-bar">
                            <div class="stat-fill" style="width: ${item.stealth}"></div>
                        </div>
                    </div>
                    <div class="stat-item">
                        <span>ЭФФЕКТИВНОСТЬ: <b>${item.acc}</b></span>
                        <div class="stat-bar">
                            <div class="stat-fill" style="width: ${item.acc}"></div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="loadout__img-wrap">
                <img src="${item.img}" alt="${item.title}" onerror="this.onerror=null; this.src='${item.fallback}';">
            </div>
        `;
    }

    renderLoadout('mask');

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(button => {
                button.classList.remove('active');
            });

            btn.classList.add('active');
            renderLoadout(btn.dataset.tab);
        });
    });

    const missionsData = [
        {
            code: 'ОПЕРАЦИЯ 01 // ЛАС-АЛЬМАС',
            title: 'Захват майора Хассана',
            desc: 'Скрытное проникновение на территорию картеля и координация снайперского огня.'
        },
        {
            code: 'ОПЕРАЦИЯ 02 // ГРАНИЦА ГРУЗИИ',
            title: 'Штурм убежища «Неоконченные дела»',
            desc: 'Зачистка укрепленного комплекса, взлом серверов и извлечение модуля разведданных.'
        },
        {
            code: 'ОПЕРАЦИЯ 03 // ЧИКАГО',
            title: 'Обезвреживание боеголовки',
            desc: 'Ночная операция совместно с сержантом МакТавишем по предотвращению ракетного удара.'
        }
    ];

    const missionsContainer = document.getElementById('missionsContainer');

    if (missionsContainer) {
        missionsContainer.innerHTML = missionsData.map(mission => `
            <div class="timeline__item hud-box">
                <span class="timeline__date">${mission.code}</span>
                <h3>${mission.title}</h3>
                <p>${mission.desc}</p>
            </div>
        `).join('');
    }

    const galleryData = [
        {
            caption: 'АРХИВ 01 // НОЧНОЙ РЕЙД',
            img: 'assets/gal-1.jpg',
            fallback: 'https://unsplash.com'
        },
        {
            caption: 'АРХИВ 02 // СНАРЯЖЕНИЕ ОТГ-141',
            img: 'assets/gal-2.jpg',
            fallback: 'https://unsplash.com'
        },
        {
            caption: 'АРХИВ 03 // ТОЧКА ЭВАКУАЦИИ',
            img: 'assets/gal-3.jpg',
            fallback: 'https://unsplash.com'
        },
        {
            caption: 'АРХИВ 04 // ЦЕНТР СВЯЗИ',
            img: 'assets/gal-4.jpg',
            fallback: 'https://unsplash.com'
        }
    ];

    const galleryContainer = document.getElementById('galleryContainer');

    if (galleryContainer) {
        galleryContainer.innerHTML = galleryData.map((item, index) => `
            <div class="gallery__item hud-box" data-idx="${index}">
                <img src="${item.img}" alt="${item.caption}" onerror="this.onerror=null; this.src='${item.fallback}';">
                <p class="gallery__label">${item.caption}</p>
            </div>
        `).join('');
    }

    const modal = document.getElementById('galleryModal');
    const modalImg = document.getElementById('modalImg');
    const modalCaption = document.getElementById('modalCaption');
    const closeModalBtn = document.getElementById('closeModalBtn');

    if (galleryContainer && modal && modalImg && modalCaption) {
        galleryContainer.querySelectorAll('.gallery__item').forEach(card => {
            card.addEventListener('click', () => {
                const item = galleryData[Number(card.dataset.idx)];

                if (!item) return;

                const image = card.querySelector('img');

                modalImg.src = image.src;
                modalImg.alt = item.caption;
                modalCaption.textContent = item.caption;
                modal.classList.add('open');
            });
        });
    }

    if (closeModalBtn && modal) {
        closeModalBtn.addEventListener('click', () => {
            modal.classList.remove('open');
        });

        modal.addEventListener('click', event => {
            if (event.target === modal) {
                modal.classList.remove('open');
            }
        });

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
                modal.classList.remove('open');
            }
        });
    }

    const burgerBtn = document.getElementById('burgerBtn');
    const mainNav = document.getElementById('mainNav');

    if (burgerBtn && mainNav) {
        burgerBtn.addEventListener('click', () => {
            mainNav.classList.toggle('open');
        });

        document.querySelectorAll('.nav__link').forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('open');
            });
        });
    }

    const redactItems = document.querySelectorAll('.redact');
    const toggleAllBtn = document.getElementById('toggleAllRedact');
    let allRevealed = false;

    redactItems.forEach(item => {
        item.addEventListener('click', () => {
            item.classList.toggle('revealed');
        });
    });

    if (toggleAllBtn) {
        toggleAllBtn.addEventListener('click', () => {
            allRevealed = !allRevealed;

            redactItems.forEach(item => {
                item.classList.toggle('revealed', allRevealed);
            });

            toggleAllBtn.textContent = allRevealed
                ? 'ВЕРНУТЬ ГРИФ СЕКРЕТНОСТИ'
                : 'СНЯТЬ ГРИФ СЕКРЕТНОСТИ';
        });
    }

    const voiceLogs = [
        '«Миссия провалена. В следующий раз мы их достанем.»',
        '«Браво-6, уходим в тень. Радиомолчание до выхода на точку.»',
        '«Никаких следов, никаких свидетелей. Работаем чисто.»',
        '«Выбор между тем, что правильно, и тем, что легко — определяет нас на поле боя.»',
        '«Призраки не умирают. Они просто исчезают в темноте.»',
        '«Соуп, держи сектор. Я прикрою с высоты.»',
        '«В нашей работе доверие — самая дорогая валюта.»'
    ];

    let currentLog = 0;
    let playTimer = null;
    let audioContext = null;

    const playBtn = document.getElementById('playAudioBtn');
    const randomQuoteBtn = document.getElementById('randomQuoteBtn');
    const equalizer = document.getElementById('equalizer');
    const audioTranscript = document.getElementById('audioTranscript');
    const audioLogTitle = document.getElementById('audioLogTitle');

    function updateLog() {
        if (audioTranscript) {
            audioTranscript.textContent = voiceLogs[currentLog];
        }

        if (audioLogTitle) {
            audioLogTitle.textContent = `АУДИОАРХИВ // ПЕРЕХВАТ ЧАСТОТЫ 141.8 МГц (ЗАПИСЬ #${currentLog + 1})`;
        }
    }

    async function playRadioSignal() {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;

        if (!AudioCtx) return;

        try {
            if (!audioContext) {
                audioContext = new AudioCtx();
            }

            if (audioContext.state === 'suspended') {
                await audioContext.resume();
            }

            const freqs = [880, 660, 990, 740, 880];

            freqs.forEach((freq, index) => {
                const osc = audioContext.createOscillator();
                const gain = audioContext.createGain();
                const startTime = audioContext.currentTime + index * 0.14;

                osc.type = 'square';
                osc.frequency.setValueAtTime(freq, startTime);

                gain.gain.setValueAtTime(0.08, startTime);
                gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.11);

                osc.connect(gain);
                gain.connect(audioContext.destination);

                osc.start(startTime);
                osc.stop(startTime + 0.12);
            });
        } catch (error) {
            console.error('Ошибка воспроизведения:', error);
        }
    }

    function stopPlayback() {
        clearTimeout(playTimer);

        if (playBtn) {
            playBtn.textContent = '▶ ПРОСЛУШАТЬ ЛОГ';
        }

        if (equalizer) {
            equalizer.classList.remove('playing');
        }
    }

    if (playBtn && equalizer) {
        playBtn.addEventListener('click', async () => {
            if (equalizer.classList.contains('playing')) {
                stopPlayback();
                return;
            }

            playBtn.textContent = '⏸ ОСТАНОВИТЬ ЛОГ';
            equalizer.classList.add('playing');

            await playRadioSignal();

            playTimer = setTimeout(stopPlayback, 2500);
        });
    }

    if (randomQuoteBtn) {
        randomQuoteBtn.addEventListener('click', () => {
            stopPlayback();

            let randomIndex;

            do {
                randomIndex = Math.floor(Math.random() * voiceLogs.length);
            } while (randomIndex === currentLog && voiceLogs.length > 1);

            currentLog = randomIndex;
            updateLog();
        });
    }

    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', async event => {
            event.preventDefault();

            formStatus.style.color = '#FFB000';
            formStatus.textContent = '[СИСТЕМА] ШИФРОВАНИЕ И ПЕРЕДАЧА ДАННЫХ...';

            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: new FormData(contactForm),
                    headers: {
                        Accept: 'application/json'
                    }
                });

                if (!response.ok) {
                    throw new Error('Ошибка отправки формы');
                }

                formStatus.style.color = '#39FF14';
                formStatus.textContent = '[УСПЕХ] ШИФРОВКА ПЕРЕДАНА В ШТАБ ОТГ-141.';

                contactForm.reset();
            } catch (error) {
                formStatus.style.color = '#D9381E';
                formStatus.textContent = '[ОШИБКА] СБОЙ КАНАЛА СВЯЗИ. ПРОВЕРЬТЕ ID FORMSPREE.';

                console.error(error);
            }
        });
    }
});
    const revealTargets = document.querySelectorAll('.section, .hud-box');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealTargets.forEach(el => {
        el.classList.add('reveal-block');
        revealObserver.observe(el);
    });
