import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { STAGES, DIFFICULTY_LEVELS } from './data/gameData';
import TopBar from './components/TopBar';
import TitleScreen from './components/TitleScreen';
import WorldMapScreen from './components/WorldMapScreen';
import RewardModal from './components/RewardModal';
import PlayfulBackground from './components/PlayfulBackground';
import Stage1Sharing from './components/stages/Stage1Sharing';
import Stage2MagicWords from './components/stages/Stage2MagicWords';
import Stage3Emotion from './components/stages/Stage3Emotion';
import Stage4TidyUp from './components/stages/Stage4TidyUp';
import Stage5Breathing from './components/stages/Stage5Breathing';
import Stage6KindnessGarden from './components/stages/Stage6KindnessGarden';
import { playClick, playCorrect, playFanfare, playGentleNudge } from './utils/soundEffects';
import { speakText, stopSpeech } from './utils/speech';

const STORAGE_KEY = 'tk_sosial_karakter_v2';

const EMPTY_STAGE_STARS = {
  'stage-1': 0,
  'stage-2': 0,
  'stage-3': 0,
  'stage-4': 0,
  'stage-5': 0,
  'stage-6': 0,
};

const DEFAULT_PROGRESS = {
  starsByLevel: {
    1: { ...EMPTY_STAGE_STARS },
    2: { ...EMPTY_STAGE_STARS },
    3: { ...EMPTY_STAGE_STARS },
  },
  unlockedStickers: [],
  dailyMissionDone: false,
  isMuted: false,
};

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('tk_sosial_karakter_v1');
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);

    const starsByLevel = {
      1: { ...EMPTY_STAGE_STARS, ...(parsed.starsByLevel?.[1] || parsed.starsByStage || {}) },
      2: { ...EMPTY_STAGE_STARS, ...(parsed.starsByLevel?.[2] || {}) },
      3: { ...EMPTY_STAGE_STARS, ...(parsed.starsByLevel?.[3] || {}) },
    };

    return {
      starsByLevel,
      unlockedStickers: Array.isArray(parsed.unlockedStickers) ? parsed.unlockedStickers : [],
      dailyMissionDone: Boolean(parsed.dailyMissionDone),
      isMuted: Boolean(parsed.isMuted),
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [progress, setProgress] = useState(loadProgress);
  const [screen, setScreen] = useState('title'); // 'title' | 'map' | 'play'
  const [activeLevel, setActiveLevel] = useState(1);
  const [activeStageId, setActiveStageId] = useState(null);
  const [stageRunKey, setStageRunKey] = useState(0);
  const [completedStage, setCompletedStage] = useState(null);
  const [currentSpeechText, setCurrentSpeechText] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const totalStars =
    [1, 2, 3].reduce(
      (sum, lvl) =>
        sum + Object.values(progress.starsByLevel[lvl] || {}).reduce((a, b) => a + b, 0),
      0
    ) + (progress.dailyMissionDone ? 1 : 0);

  const level1DoneCount = Object.values(progress.starsByLevel[1] || {}).filter((s) => s > 0).length;
  const level2DoneCount = Object.values(progress.starsByLevel[2] || {}).filter((s) => s > 0).length;

  const unlockedLevels = {
    1: true,
    2: level1DoneCount === STAGES.length,
    3: level2DoneCount === STAGES.length,
  };

  const handleSpeak = useCallback(
    (text) => {
      speakText(text, { isMuted: progress.isMuted });
    },
    [progress.isMuted]
  );

  const handleToggleMute = () => {
    setProgress((prev) => {
      const nextMuted = !prev.isMuted;
      if (nextMuted) {
        stopSpeech();
      } else {
        playClick(false);
      }
      return { ...prev, isMuted: nextMuted };
    });
  };

  const handleSelectLevelAndEnterMap = (level) => {
    if (!unlockedLevels[level]) {
      playGentleNudge(progress.isMuted);
      handleSpeak(`Yuk, selesaikan semua permainan di Level ${level - 1} dulu untuk membuka Level ${level}!`);
      return false;
    }
    playClick(progress.isMuted);
    setActiveLevel(level);
    setScreen('map');
    handleSpeak(`Level ${level}! Pilih permainan yang ingin kamu mainkan!`);
    return true;
  };

  const handleSelectStage = (stageId) => {
    playClick(progress.isMuted);
    setActiveStageId(stageId);
    setStageRunKey((k) => k + 1);
    setCompletedStage(null);
    setScreen('play');
  };

  const handleBackToMap = () => {
    playClick(progress.isMuted);
    stopSpeech();
    setCompletedStage(null);
    setActiveStageId(null);
    setScreen('map');
  };

  const handleCompleteDailyMission = () => {
    playCorrect(progress.isMuted);
    handleSpeak('Hore! Kamu sudah melakukan kebaikan hari ini dan mendapat satu bintang!');
    setProgress((prev) => ({ ...prev, dailyMissionDone: true }));
  };

  const handleCompleteStage = () => {
    const stageObj = STAGES.find((s) => s.id === activeStageId);
    if (!stageObj) return;

    playFanfare(progress.isMuted);
    handleSpeak(
      `Hore! Kamu hebat! Kamu berhasil menyelesaikan ${stageObj.title} Level ${activeLevel}!`
    );

    setProgress((prev) => {
      const unlocked = prev.unlockedStickers.includes(stageObj.stickerId)
        ? prev.unlockedStickers
        : [...prev.unlockedStickers, stageObj.stickerId];
      return {
        ...prev,
        starsByLevel: {
          ...prev.starsByLevel,
          [activeLevel]: {
            ...prev.starsByLevel[activeLevel],
            [stageObj.id]: 3,
          },
        },
        unlockedStickers: unlocked,
      };
    });

    setCompletedStage(stageObj);
  };

  const handleReplayStage = () => {
    playClick(progress.isMuted);
    setCompletedStage(null);
    setStageRunKey((k) => k + 1);
  };

  const handleResetProgress = () => {
    playClick(progress.isMuted);
    setActiveLevel(1);
    setProgress((prev) => ({
      ...DEFAULT_PROGRESS,
      isMuted: prev.isMuted,
    }));
  };

  const activeStage = STAGES.find((s) => s.id === activeStageId);
  const activeLevelObj = DIFFICULTY_LEVELS.find((l) => l.level === activeLevel) || DIFFICULTY_LEVELS[0];

  return (
    <div className="relative min-h-screen flex flex-col">
      <PlayfulBackground />
      <div className="relative z-10 min-h-screen flex flex-col">
        <TopBar
          showBack={screen === 'play' || screen === 'map'}
          backLabel={screen === 'play' ? 'Peta' : 'Beranda'}
          onBack={() => {
            if (screen === 'play') {
              handleBackToMap();
            } else {
              playClick(progress.isMuted);
              stopSpeech();
              setScreen('title');
            }
          }}
          totalStars={totalStars}
          isMuted={progress.isMuted}
          onToggleMute={handleToggleMute}
          showRepeatSpeech={screen === 'play' && Boolean(currentSpeechText)}
          onRepeatSpeech={() => {
            playClick(progress.isMuted);
            speakText(currentSpeechText, { isMuted: progress.isMuted });
          }}
        />

        <main className="flex-1 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {screen === 'title' && (
              <motion.div
                key="screen-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <TitleScreen
                  progress={progress}
                  unlockedLevels={unlockedLevels}
                  onSelectLevelAndEnterMap={handleSelectLevelAndEnterMap}
                  onResetProgress={handleResetProgress}
                  totalStars={totalStars}
                />
              </motion.div>
            )}

            {screen === 'map' && (
              <motion.div
                key="screen-map"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
              >
                <WorldMapScreen
                  progress={progress}
                  activeLevel={activeLevel}
                  onSelectStage={handleSelectStage}
                  onCompleteDailyMission={handleCompleteDailyMission}
                />
              </motion.div>
            )}

            {screen === 'play' && activeStage && (
              <motion.div
                key={`screen-play-${activeStage.id}-lvl${activeLevel}-${stageRunKey}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="pt-2"
              >
                <div className="text-center mb-3 px-4">
                  <div className="flex items-center justify-center gap-2 flex-wrap mb-1">
                    <span className={`inline-block px-4 py-1 rounded-full font-display text-sm font-bold ${activeLevelObj.badgeClass}`}>
                      {activeLevelObj.icon} {activeLevelObj.name} ({activeLevelObj.label})
                    </span>
                    <span className={`inline-block px-4 py-1 rounded-full font-display text-sm font-bold ${activeStage.badgeClass}`}>
                      {activeStage.subtitle}
                    </span>
                  </div>
                  <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#3B3355]">
                    {activeStage.title}
                  </h1>
                </div>

                {activeStage.id === 'stage-1' && (
                  <Stage1Sharing
                    difficultyLevel={activeLevel}
                    isMuted={progress.isMuted}
                    onSpeak={handleSpeak}
                    onSetSpeechText={setCurrentSpeechText}
                    onComplete={handleCompleteStage}
                  />
                )}
                {activeStage.id === 'stage-2' && (
                  <Stage2MagicWords
                    difficultyLevel={activeLevel}
                    isMuted={progress.isMuted}
                    onSpeak={handleSpeak}
                    onSetSpeechText={setCurrentSpeechText}
                    onComplete={handleCompleteStage}
                  />
                )}
                {activeStage.id === 'stage-3' && (
                  <Stage3Emotion
                    difficultyLevel={activeLevel}
                    isMuted={progress.isMuted}
                    onSpeak={handleSpeak}
                    onSetSpeechText={setCurrentSpeechText}
                    onComplete={handleCompleteStage}
                  />
                )}
                {activeStage.id === 'stage-4' && (
                  <Stage4TidyUp
                    difficultyLevel={activeLevel}
                    isMuted={progress.isMuted}
                    onSpeak={handleSpeak}
                    onSetSpeechText={setCurrentSpeechText}
                    onComplete={handleCompleteStage}
                  />
                )}
                {activeStage.id === 'stage-5' && (
                  <Stage5Breathing
                    difficultyLevel={activeLevel}
                    isMuted={progress.isMuted}
                    onSpeak={handleSpeak}
                    onSetSpeechText={setCurrentSpeechText}
                    onComplete={handleCompleteStage}
                  />
                )}
                {activeStage.id === 'stage-6' && (
                  <Stage6KindnessGarden
                    difficultyLevel={activeLevel}
                    isMuted={progress.isMuted}
                    onSpeak={handleSpeak}
                    onSetSpeechText={setCurrentSpeechText}
                    onComplete={handleCompleteStage}
                  />
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {completedStage && (
          <RewardModal
            stage={completedStage}
            onReplay={handleReplayStage}
            onBackToMap={handleBackToMap}
          />
        )}
      </div>
    </div>
  );
}
