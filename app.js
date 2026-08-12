// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//   APP – HSK 5 学习平台 (FIXED: Fill-in-the-blank answer matching)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const { useState, useEffect, useMemo, useRef } = React;

// ----- helpers -----
function getProgressMap() {
    try {
        return JSON.parse(localStorage.getItem('hsk5_progress') || '{}');
    } catch { return {}; }
}

function saveProgressMap(map) {
    localStorage.setItem('hsk5_progress', JSON.stringify(map));
}

function getProgress(lessonId) {
    const map = getProgressMap();
    return map[lessonId] || { vocab: [], exercises: [], completed: false };
}

function setProgress(lessonId, prog) {
    const map = getProgressMap();
    map[lessonId] = prog;
    saveProgressMap(map);
}

function getStreak() {
    try { return parseInt(localStorage.getItem('hsk5_streak') || '0'); } catch { return 0; }
}
function setStreak(v) { localStorage.setItem('hsk5_streak', String(v)); }

function getStudyTime() {
    try { return parseInt(localStorage.getItem('hsk5_studytime') || '0'); } catch { return 0; }
}
function setStudyTime(v) { localStorage.setItem('hsk5_studytime', String(v)); }

// ----- volume helpers -----
function getLessonVolume(lessonId) {
    const num = parseInt(lessonId.replace('L', ''));
    return num <= 18 ? 'upper' : 'lower';
}

// ----- main app -----
function App() {
    const [dark, setDark] = useState(() => localStorage.getItem('hsk5_dark') === 'true');
    const [currentLessonId, setCurrentLessonId] = useState(() => {
        const saved = localStorage.getItem('hsk5_current');
        if (saved && RAW_LESSONS.some(l => l.id === saved)) return saved;
        return 'L01';
    });
    const [step, setStep] = useState(() => {
        const saved = localStorage.getItem('hsk5_step');
        return saved ? parseInt(saved) : 0;
    });
    const [streak, setStreakState] = useState(getStreak);
    const [studyTime, setStudyTimeState] = useState(getStudyTime);
    const [timerStart, setTimerStart] = useState(Date.now());
    const [progressVersion, setProgressVersion] = useState(0);

    const [volume, setVolume] = useState(() => {
        const saved = localStorage.getItem('hsk5_volume');
        if (saved === 'upper' || saved === 'lower') return saved;
        return getLessonVolume(currentLessonId);
    });

    const refreshProgress = () => setProgressVersion(v => v + 1);

    useEffect(() => {
        const interval = setInterval(() => {
            const elapsed = Math.floor((Date.now() - timerStart) / 1000);
            if (elapsed > 10) {
                const newTime = getStudyTime() + 10;
                setStudyTimeState(newTime);
                setStudyTime(newTime);
                setTimerStart(Date.now());
            }
        }, 10000);
        return () => clearInterval(interval);
    }, [timerStart]);

    useEffect(() => {
        localStorage.setItem('hsk5_dark', String(dark));
        document.body.classList.toggle('dark', dark);
    }, [dark]);

    useEffect(() => {
        localStorage.setItem('hsk5_current', currentLessonId);
    }, [currentLessonId]);

    useEffect(() => {
        localStorage.setItem('hsk5_step', String(step));
    }, [step]);

    useEffect(() => {
        localStorage.setItem('hsk5_volume', volume);
    }, [volume]);

    const lessonsForVolume = useMemo(() => {
        return RAW_LESSONS.filter(l => getLessonVolume(l.id) === volume);
    }, [volume]);

    useEffect(() => {
        if (!lessonsForVolume.some(l => l.id === currentLessonId)) {
            if (lessonsForVolume.length > 0) {
                setCurrentLessonId(lessonsForVolume[0].id);
                setStep(0);
            }
        }
    }, [volume, lessonsForVolume, currentLessonId]);

    const lesson = useMemo(() => {
        return RAW_LESSONS.find(l => l.id === currentLessonId) || lessonsForVolume[0] || RAW_LESSONS[0];
    }, [currentLessonId, lessonsForVolume]);

    const progress = useMemo(() => {
        return getProgress(lesson.id);
    }, [lesson.id, progressVersion]);

    const allLessons = lessonsForVolume;

    const totalVocab = lesson.vocab.length;
    const learnedVocab = progress.vocab ? progress.vocab.length : 0;
    const vocabPct = totalVocab > 0 ? Math.round((learnedVocab / totalVocab) * 100) : 0;

    const totalExercises = lesson.exercises.reduce((acc, ex) => {
        if (ex.type === 'choice') return acc + ex.items.length;
        if (ex.type === 'fill') return acc + ex.items.length;
        return acc;
    }, 0);
    const doneExercises = progress.exercises ? progress.exercises.length : 0;
    const exPct = totalExercises > 0 ? Math.round((doneExercises / totalExercises) * 100) : 0;

    const overallPct = Math.round(vocabPct * 0.5 + exPct * 0.5);
    const allDone = progress.completed;

    function handleSetProgress(prog) {
        setProgress(lesson.id, prog);
        refreshProgress();
    }

    function handleNext() {
        if (step < 4) {
            setStep(step + 1);
        } else {
            if (!progress.completed) {
                const newProg = { ...progress, completed: true };
                setProgress(lesson.id, newProg);
                refreshProgress();
                const s = getStreak() + 1;
                setStreakState(s);
                setStreak(s);
            }
            const idx = allLessons.findIndex(l => l.id === lesson.id);
            if (idx < allLessons.length - 1) {
                setCurrentLessonId(allLessons[idx + 1].id);
                setStep(0);
            } else {
                alert('🎉 恭喜你完成了所有课程！');
            }
        }
    }

    function handlePrev() {
        if (step > 0) {
            setStep(step - 1);
        } else {
            const idx = allLessons.findIndex(l => l.id === lesson.id);
            if (idx > 0) {
                setCurrentLessonId(allLessons[idx - 1].id);
                setStep(4);
            }
        }
    }

    function goToLesson(id) {
        setCurrentLessonId(id);
        setStep(0);
    }

    function switchVolume(newVolume) {
        if (newVolume === volume) return;
        setVolume(newVolume);
    }

    const steps = ['📖 阅读', '📚 词汇', '📝 笔记', '✏️ 练习', '🏁 完成'];

    const idx = allLessons.findIndex(l => l.id === lesson.id);
    const isLast = idx === allLessons.length - 1;

    return (
        <div className="app-wrapper">
            {/* Header */}
            <header className="app-header glass">
                <div className="flex items-center gap-2">
                    <h1>HSK 5 学习平台</h1>
                    <span className="badge">上册</span>
                </div>
                <div className="flex items-center gap-3">
                    <div className="volume-switcher">
                        <button
                            className={`volume-btn ${volume === 'upper' ? 'active' : ''}`}
                            onClick={() => switchVolume('upper')}
                        >
                            上册
                        </button>
                        <button
                            className={`volume-btn ${volume === 'lower' ? 'active' : ''}`}
                            onClick={() => switchVolume('lower')}
                        >
                            下册
                        </button>
                    </div>
                    <div className="header-stats">
                        <span>🔥 {streak} 天</span>
                        <span>⏱ {Math.floor(studyTime / 60)}m</span>
                        <button onClick={() => setDark(!dark)} className="theme-toggle">
                            {dark ? '☀️' : '🌙'}
                        </button>
                    </div>
                </div>
            </header>

            {/* Lesson selector */}
            <div className="lesson-strip">
                {allLessons.map(l => {
                    const p = getProgress(l.id);
                    const done = p.completed;
                    return (
                        <button
                            key={l.id}
                            onClick={() => goToLesson(l.id)}
                            className={`lesson-btn ${l.id === currentLessonId ? 'active' : ''} ${done ? 'done' : ''}`}
                        >
                            {l.id.replace('L', '')}
                            {done && ' ✓'}
                        </button>
                    );
                })}
            </div>

            {/* Progress bar */}
            <div className="progress-row">
                <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${overallPct}%` }} />
                </div>
                <span className="progress-label">{overallPct}%</span>
            </div>

            {/* Steps */}
            <div className="steps-row">
                {steps.map((s, i) => (
                    <div
                        key={i}
                        className={`step-pill ${i === step ? 'active' : ''}`}
                        onClick={() => setStep(i)}
                        style={{ cursor: 'pointer' }}
                    >
                        <span className="num">{i + 1}</span>
                        <span>{s}</span>
                    </div>
                ))}
            </div>

            {/* Content */}
            <div className="content-area">
                {step === 0 && <LessonReader lesson={lesson} />}
                {step === 1 && (
                    <VocabularyViewer
                        lesson={lesson}
                        progress={progress}
                        setProgress={handleSetProgress}
                    />
                )}
                {step === 2 && <NotesViewer lesson={lesson} />}
                {step === 3 && (
                    <ExerciseViewer
                        lesson={lesson}
                        progress={progress}
                        setProgress={handleSetProgress}
                    />
                )}
                {step === 4 && <CompletionView lesson={lesson} progress={progress} />}
            </div>

            {/* Navigation */}
            <div className="nav-row">
                <div className="nav-left">
                    <button onClick={handlePrev} className="btn-secondary">
                        ← {step > 0 ? '上一步' : '上一课'}
                    </button>
                </div>
                <div className="nav-right">
                    <button onClick={handleNext} className="btn-primary">
                        {step < 4 ? '下一步 →' : isLast ? '🎉 完成' : '📖 下一课 →'}
                    </button>
                </div>
            </div>

            {/* Footer stats */}
            <div className="mt-4 text-xs text-muted flex-wrap gap-4" style={{ display: 'flex', justifyContent: 'center' }}>
                <span>词汇: {learnedVocab}/{totalVocab}</span>
                <span>练习: {doneExercises}/{totalExercises}</span>
                {allDone && <span style={{ color: '#22c55e', fontWeight: 600 }}>✅ 已完成</span>}
            </div>
        </div>
    );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//   COMPONENTS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function LessonReader({ lesson }) {
    return (
        <div className="card prose">
            <h2>{lesson.title}</h2>
            <div className="lesson-id">{lesson.id}</div>
            <div className="content-text mt-3">
                {lesson.content.split('\n').map((p, i) => {
                    if (p.trim() === '') return <br key={i} />;
                    return <p key={i}>{p}</p>;
                })}
            </div>
        </div>
    );
}

function VocabularyViewer({ lesson, progress, setProgress }) {
    const [flipped, setFlipped] = useState({});
    const [favorites, setFavorites] = useState(() => {
        try { return JSON.parse(localStorage.getItem('hsk5_favorites') || '[]'); } catch { return []; }
    });
    const [search, setSearch] = useState('');
    const [filterPos, setFilterPos] = useState('all');
    const [showSaved, setShowSaved] = useState(false);
    const [highlightWord, setHighlightWord] = useState(null);

    const cardRefs = useRef({});

    const toggleFlip = (idx) => setFlipped({ ...flipped, [idx]: !flipped[idx] });

    const toggleFavorite = (word) => {
        const newFavs = favorites.includes(word) ? favorites.filter(w => w !== word) : [...favorites, word];
        setFavorites(newFavs);
        localStorage.setItem('hsk5_favorites', JSON.stringify(newFavs));
    };

    const markLearned = (word) => {
        const learned = progress.vocab || [];
        if (!learned.includes(word)) {
            const newLearned = [...learned, word];
            setProgress({ ...progress, vocab: newLearned });
        }
    };

    const isLearned = (word) => (progress.vocab || []).includes(word);
    const isFav = (word) => favorites.includes(word);

    const learnedWords = (progress.vocab || [])
        .filter(word => lesson.vocab.some(v => v.chinese === word));

    const favoriteWords = favorites
        .filter(word => lesson.vocab.some(v => v.chinese === word));

    const allSavedWords = [...new Set([...learnedWords, ...favoriteWords])];

    const filtered = lesson.vocab.filter(v => {
        const match = v.chinese.includes(search) || v.pinyin.includes(search) ||
            v.english.toLowerCase().includes(search.toLowerCase());
        const posMatch = filterPos === 'all' || v.pos === filterPos;
        return match && posMatch;
    });

    const posOptions = [...new Set(lesson.vocab.map(v => v.pos))];

    const jumpToWord = (word) => {
        const idx = lesson.vocab.findIndex(v => v.chinese === word);
        if (idx === -1) return;

        setFlipped({ ...flipped, [idx]: true });
        setHighlightWord(word);
        setTimeout(() => setHighlightWord(null), 3000);

        const card = cardRefs.current[idx];
        if (card) {
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        setSearch('');
        setFilterPos('all');
    };

    return (
        <div className="card">
            <div className="flex-wrap gap-3 mb-4" style={{ display: 'flex', alignItems: 'center' }}>
                <input
                    type="text"
                    placeholder="搜索词汇…"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="search-input"
                />
                <select
                    value={filterPos}
                    onChange={e => setFilterPos(e.target.value)}
                    className="select-filter"
                >
                    <option value="all">全部词性</option>
                    {posOptions.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
                <button
                    onClick={() => setFlipped({})}
                    className="text-sm text-blue-500 hover:text-blue-600 dark:text-blue-400"
                    style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
                >
                    重置翻转
                </button>
                <button
                    onClick={() => setShowSaved(!showSaved)}
                    className={`text-sm ${showSaved ? 'text-purple-600 dark:text-purple-300' : 'text-purple-500 hover:text-purple-600 dark:text-purple-400'}`}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
                >
                    {showSaved ? '📂 隐藏已存词汇' : `📂 已存词汇 (${allSavedWords.length})`}
                </button>
            </div>

            {showSaved && (
                <div className="saved-words-section mb-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700">
                    <div className="text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                        📂 已存词汇 ({allSavedWords.length} 个) — 点击跳转到卡片
                    </div>
                    {allSavedWords.length === 0 ? (
                        <div className="text-sm text-muted py-2">
                            💡 还没有已存词汇。点击卡片上的「标记已学」或「⭐」来保存词汇！
                        </div>
                    ) : (
                        <div className="flex flex-wrap gap-4">
                            {learnedWords.length > 0 && (
                                <div>
                                    <span className="text-xs text-muted">✅ 已学 ({learnedWords.length})：</span>
                                    {learnedWords.map((word, i) => (
                                        <span
                                            key={i}
                                            onClick={() => jumpToWord(word)}
                                            className="saved-word-tag learned-tag"
                                        >
                                            {word}
                                        </span>
                                    ))}
                                </div>
                            )}
                            {favoriteWords.length > 0 && (
                                <div>
                                    <span className="text-xs text-muted">⭐ 收藏 ({favoriteWords.length})：</span>
                                    {favoriteWords.map((word, i) => (
                                        <span
                                            key={i}
                                            onClick={() => jumpToWord(word)}
                                            className="saved-word-tag fav-tag"
                                        >
                                            {word}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                    <div className="text-xs text-muted mt-2">💡 点击任意已存词汇 → 自动跳转到该卡片并翻转显示释义</div>
                </div>
            )}

            <div className="text-xs text-muted mb-2">📚 所有词汇 ({filtered.length}/{lesson.vocab.length})</div>
            <div className="vocab-grid">
                {filtered.map((v) => {
                    const realIdx = lesson.vocab.indexOf(v);
                    const isFlipped = flipped[realIdx] || false;
                    const learned = isLearned(v.chinese);
                    const fav = isFav(v.chinese);
                    const isHighlighted = highlightWord === v.chinese;

                    return (
                        <div
                            key={realIdx}
                            ref={el => cardRefs.current[realIdx] = el}
                            className={`flip-card ${isFlipped ? 'flipped' : ''} ${isHighlighted ? 'highlight-pulse' : ''}`}
                            onClick={() => toggleFlip(realIdx)}
                        >
                            <div className="flip-card-inner">
                                <div className="flip-card-front">
                                    <div className="chinese">{v.chinese}</div>
                                    <div className="pinyin">{v.pinyin}</div>
                                    <div className="pos-tag">
                                        <span className="tag">{v.pos}</span>
                                        {learned && <span className="tag" style={{ background: '#dcfce7', color: '#16a34a', marginLeft: 4 }}>✓</span>}
                                        {fav && <span className="tag" style={{ background: '#fef9c3', color: '#ca8a04', marginLeft: 4 }}>⭐</span>}
                                    </div>
                                    <div className="hint">点击翻转</div>
                                </div>
                                <div className="flip-card-back">
                                    <div className="english">{v.english}</div>
                                    <div className="pinyin">{v.pinyin}</div>
                                    <div className="pos">{v.pos}</div>
                                    <div className="actions">
                                        <button
                                            onClick={(e) => { e.stopPropagation(); markLearned(v.chinese); }}
                                            className={learned ? 'learned' : ''}
                                        >
                                            {learned ? '✓ 已学' : '标记已学'}
                                        </button>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); toggleFavorite(v.chinese); }}
                                            className={fav ? 'fav' : ''}
                                        >
                                            {fav ? '⭐' : '☆'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
            {filtered.length === 0 && (
                <div className="text-center text-muted py-8">没有找到匹配的词汇</div>
            )}
            <div className="mt-3 text-sm text-muted text-center">
                已学 {progress.vocab?.length || 0} / {lesson.vocab.length} 个词汇
            </div>
        </div>
    );
}

function NotesViewer({ lesson }) {
    return (
        <div className="space-y-4">
            {lesson.notes.map((note, i) => (
                <div key={i} className="card note-card">
                    <h3 style={{ fontWeight: 700, fontSize: '1.1rem' }}>{note.title}</h3>
                    {note.type === 'comparison' && <span className="type-tag">词语辨析</span>}
                    {note.type === 'grammar' && <span className="type-tag grammar">语法</span>}
                    <div className="mt-2 text-sm" style={{ lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>{note.content}</div>
                    {note.examples && note.examples.length > 0 && (
                        <div className="mt-3">
                            <div className="text-xs text-muted" style={{ fontWeight: 600 }}>例句</div>
                            {note.examples.map((ex, j) => (
                                <div key={j} className="example">{ex}</div>
                            ))}
                        </div>
                    )}
                </div>
            ))}
            {lesson.notes.length === 0 && (
                <div className="card text-center text-muted py-8">本课暂无笔记内容</div>
            )}
        </div>
    );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//   ExerciseViewer – FIXED: supports both Chinese and English separators
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function ExerciseViewer({ lesson, progress, setProgress }) {
    const [answers, setAnswers] = useState({});
    const [submitted, setSubmitted] = useState({});
    const [score, setScore] = useState(null);

    const allDone = useMemo(() => {
        let total = 0, done = 0;
        lesson.exercises.forEach(ex => {
            ex.items.forEach((_, idx) => {
                const key = `${ex.type}-${lesson.exercises.indexOf(ex)}-${idx}`;
                total++;
                if (submitted[key]) done++;
            });
        });
        return { total, done };
    }, [lesson.exercises, submitted]);

    const handleChoice = (exIdx, itemIdx, choice) => {
        const key = `choice-${exIdx}-${itemIdx}`;
        setAnswers({ ...answers, [key]: choice });
    };

    const handleFill = (exIdx, itemIdx, value) => {
        const key = `fill-${exIdx}-${itemIdx}`;
        setAnswers({ ...answers, [key]: value });
    };

    const submitExercise = (exIdx, itemIdx, type) => {
        const key = `${type}-${exIdx}-${itemIdx}`;
        setSubmitted({ ...submitted, [key]: true });
        const exKey = `${type}-${exIdx}-${itemIdx}`;
        const doneList = progress.exercises || [];
        if (!doneList.includes(exKey)) {
            setProgress({ ...progress, exercises: [...doneList, exKey] });
        }
    };

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // FIXED: Supports Chinese comma (，), English comma (,),
    // semicolon (； or ;), and any whitespace.
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    const isCorrect = (exIdx, itemIdx, type) => {
        const ex = lesson.exercises[exIdx];
        const key = `${type}-${exIdx}-${itemIdx}`;
        if (!submitted[key]) return null;

        if (type === 'choice') {
            const item = ex.items[itemIdx];
            return answers[key] === item.answer;
        }

        if (type === 'fill') {
            const item = ex.items[itemIdx];
            const rawAnswer = answers[key] || '';

            // Split user answer by common separators: Chinese comma, English comma, semicolon, etc.
            const userParts = rawAnswer
                .split(/[,，、;；\s]+/)
                .map(s => s.trim())
                .filter(s => s.length > 0);

            // Split expected answer similarly
            const expectedParts = item.answer
                .split(/[,，、;；\s]+/)
                .map(s => s.trim())
                .filter(s => s.length > 0);

            // Both must have the same number of parts
            if (userParts.length !== expectedParts.length) return false;

            // Sort both and compare element by element
            const sortedUser = [...userParts].sort();
            const sortedExpected = [...expectedParts].sort();
            return sortedUser.every((val, i) => val === sortedExpected[i]);
        }

        return null;
    };

    const getFeedback = (exIdx, itemIdx, type) => {
        const correct = isCorrect(exIdx, itemIdx, type);
        if (correct === null) return null;
        return correct ? '✅ 正确！' : '❌ 再想想……';
    };

    // Compute score
    useEffect(() => {
        let correct = 0, total = 0;
        lesson.exercises.forEach((ex, exIdx) => {
            ex.items.forEach((item, idx) => {
                const key = `${ex.type}-${exIdx}-${idx}`;
                if (submitted[key]) {
                    total++;
                    if (ex.type === 'choice') {
                        if (answers[key] === item.answer) correct++;
                    } else if (ex.type === 'fill') {
                        const raw = answers[key] || '';
                        const userParts = raw.split(/[,，、;；\s]+/).map(s => s.trim()).filter(s => s.length > 0);
                        const expectedParts = item.answer.split(/[,，、;；\s]+/).map(s => s.trim()).filter(s => s.length > 0);
                        const sortedUser = [...userParts].sort();
                        const sortedExpected = [...expectedParts].sort();
                        if (sortedUser.length === sortedExpected.length &&
                            sortedUser.every((v, i) => v === sortedExpected[i])) {
                            correct++;
                        }
                    }
                }
            });
        });
        setScore(total > 0 ? Math.round((correct / total) * 100) : null);
    }, [submitted, answers, lesson.exercises]);

    return (
        <div className="space-y-4">
            {lesson.exercises.map((ex, exIdx) => (
                <div key={exIdx} className="card">
                    <h3 style={{ fontWeight: 700, marginBottom: 6 }}>
                        {ex.type === 'choice' ? '选择题' : '填空题'}
                    </h3>
                    <div className="text-sm text-muted mb-3">{ex.question}</div>

                    {ex.type === 'choice' && (
                        <div className="space-y-3">
                            {ex.items.map((item, idx) => {
                                const key = `choice-${exIdx}-${idx}`;
                                const ans = answers[key];
                                const sub = submitted[key];
                                const correct = sub && ans === item.answer;
                                const wrong = sub && ans && ans !== item.answer;
                                return (
                                    <div key={idx} className="border-b border-gray-100 dark:border-gray-800 pb-3 last:border-0">
                                        <div className="text-sm font-medium mb-1">{item.question}</div>
                                        <div className="flex flex-wrap gap-2">
                                            {item.options.map((opt) => {
                                                const letter = opt.charAt(0);
                                                const isSelected = ans === letter;
                                                let cls = 'exercise-option';
                                                if (sub) {
                                                    if (isSelected && correct) cls += ' correct';
                                                    else if (isSelected && wrong) cls += ' wrong';
                                                    else if (correct && opt.startsWith(item.answer)) cls += ' correct';
                                                } else if (isSelected) cls += ' selected';
                                                return (
                                                    <button
                                                        key={opt}
                                                        className={cls}
                                                        onClick={() => { if (!sub) handleChoice(exIdx, idx, letter); }}
                                                        disabled={sub}
                                                    >
                                                        {opt}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                        {sub && (
                                            <div className="mt-1 text-sm">
                                                {correct ? '✅ 正确！' : `❌ 正确答案是 ${item.answer}`}
                                            </div>
                                        )}
                                        {!sub && (
                                            <button
                                                onClick={() => submitExercise(exIdx, idx, 'choice')}
                                                className="mt-2 text-xs text-blue-500 hover:text-blue-600"
                                                disabled={!ans}
                                                style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
                                            >
                                                提交答案
                                            </button>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {ex.type === 'fill' && (
                        <div className="space-y-3">
                            {ex.items.map((item, idx) => {
                                const key = `fill-${exIdx}-${idx}`;
                                const val = answers[key] || '';
                                const sub = submitted[key];
                                const correct = isCorrect(exIdx, idx, 'fill');

                                return (
                                    <div key={idx} className="border-b border-gray-100 dark:border-gray-800 pb-3 last:border-0">
                                        <div className="text-sm">{item.blank}</div>
                                        <div className="flex gap-2 mt-1 flex-wrap items-center">
                                            <input
                                                type="text"
                                                value={val}
                                                onChange={e => handleFill(exIdx, idx, e.target.value)}
                                                disabled={sub}
                                                className="search-input"
                                                style={{ flex: '1 1 140px', minWidth: 100 }}
                                                placeholder="填写答案（多个答案用逗号分隔）"
                                            />
                                            {!sub && (
                                                <button
                                                    onClick={() => submitExercise(exIdx, idx, 'fill')}
                                                    className="text-xs text-blue-500 hover:text-blue-600"
                                                    disabled={!val.trim()}
                                                    style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
                                                >
                                                    提交
                                                </button>
                                            )}
                                        </div>
                                        {sub && (
                                            <div className="mt-1 text-sm">
                                                {correct ? '✅ 正确！' : `❌ 正确答案: ${item.answer}`}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            ))}

            {score !== null && (
                <div className="card text-center">
                    <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#3b82f6' }}>{score}%</div>
                    <div className="text-sm text-muted">练习得分</div>
                </div>
            )}

            {allDone.total > 0 && allDone.done === allDone.total && (
                <div className="card text-center" style={{ borderColor: '#22c55e', background: '#f0fdf4' }}>
                    <div style={{ color: '#16a34a', fontWeight: 600 }}>🎉 所有练习已完成！</div>
                </div>
            )}
        </div>
    );
}

function CompletionView({ lesson, progress }) {
    const totalVocab = lesson.vocab.length;
    const learned = progress.vocab?.length || 0;
    const totalEx = lesson.exercises.reduce((acc, ex) => acc + ex.items.length, 0);
    const doneEx = progress.exercises?.length || 0;

    return (
        <div className="card text-center" style={{ paddingTop: 40, paddingBottom: 40 }}>
            <div style={{ fontSize: '4rem', marginBottom: 12 }}>🏆</div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 700 }}>{lesson.title}</h2>
            <p className="text-muted">学习完成！</p>
            <div className="completion-grid">
                <div className="completion-stat">
                    <div className="value" style={{ color: '#3b82f6' }}>{learned}/{totalVocab}</div>
                    <div className="label">词汇</div>
                </div>
                <div className="completion-stat">
                    <div className="value" style={{ color: '#22c55e' }}>{doneEx}/{totalEx}</div>
                    <div className="label">练习</div>
                </div>
                <div className="completion-stat">
                    <div className="value" style={{ color: '#8b5cf6' }}>
                        {totalEx > 0 ? Math.round((doneEx / totalEx) * 100) : 0}%
                    </div>
                    <div className="label">完成率</div>
                </div>
            </div>
            {progress.completed && (
                <div className="mt-3" style={{ color: '#22c55e', fontWeight: 600 }}>✅ 本课已标记完成</div>
            )}
        </div>
    );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//   RENDER
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
