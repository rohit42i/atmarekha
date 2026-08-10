import { useEffect, useMemo, useState } from 'react';
import { gsap } from 'gsap';
import ChapterReader from './components/sections/ChapterReader';
import { CHAPTERS } from './data/siteData';
import Sidebar from './components/Sidebar';
import SiteHeader from './components/SiteHeader';
import HeroSection from './components/sections/HeroSection';
import RecentUpload from './components/sections/RecentUpload';
import ReadingPage from './components/sections/ReadingPage';
import Footer from './components/Footer';
import ThemeToggle from './components/ui/ThemeToggle';
import FabPlay from './components/ui/FabPlay';
import CommentsSheet from './components/modals/CommentsSheet';
import RatingModal from './components/modals/RatingModal';
import ComingSoonModal from './components/modals/ComingSoonModal';
import HelpCenter from './components/sections/HelpCenter';
import About from './components/sections/About';
import Contact from './components/sections/Contact';
import LatestUpdates from './components/sections/LatestUpdates';
import ImageShowcase from './components/sections/ImageShowcase';

export default function App() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [activePage, setActivePage] = useState('index');
  const [activeStoryId, setActiveStoryId] = useState(null);
  const [activeChapterId, setActiveChapterId] = useState(null);
  const [isReversed, setIsReversed] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [displayRating, setDisplayRating] = useState('4.9');
  const [currentRating, setCurrentRating] = useState(0);
  const [isRatingOpen, setIsRatingOpen] = useState(false);
  const [isComingSoonOpen, setIsComingSoonOpen] = useState(false);
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [activeChapter, setActiveChapter] = useState('Ch. 1');
  const [commentInput, setCommentInput] = useState('');
  const [commentName, setCommentName] = useState('');
  const [commentsByChapter, setCommentsByChapter] = useState({});

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    const savedRating = localStorage.getItem('storyRating');
    if (savedRating) setDisplayRating(savedRating);
    setIsSaved(localStorage.getItem('isSaved') === 'true');
  }, []);

  useEffect(() => {
    localStorage.setItem('isSaved', isSaved ? 'true' : 'false');
  }, [isSaved]);

  const chapters = useMemo(() => (isReversed ? [...CHAPTERS].reverse() : [...CHAPTERS]), [isReversed]);

  useEffect(() => {
    const handleRoute = () => {
      const hash = window.location.hash.split('?')[0] || '#index';
      let pageId = hash.replace('#', '') || 'index';

      if (pageId.startsWith('reading/')) {
        setActiveStoryId(pageId.split('/')[1]);
        pageId = 'reading';
      } else if (pageId === 'reading') {
        setActiveStoryId(null);
      } else if (pageId.startsWith('read-chapter/')) {
        setActiveChapterId(pageId.split('/')[1]);
        pageId = 'chapter-reader';
      }

      setActivePage(pageId);
      window.scrollTo(0, 0);
    };

    handleRoute();
    window.addEventListener('hashchange', handleRoute);
    return () => window.removeEventListener('hashchange', handleRoute);
  }, []);

  useEffect(() => {
    if (activePage !== 'index') return;
    const ctx = gsap.context(() => {
      const heroTitle = gsap.utils.toArray('.hero-title');
      const heroSub = gsap.utils.toArray('.hero-sub');
      const heroCta = gsap.utils.toArray('.hero-cta');
      const cards = gsap.utils.toArray('.card-animate');
      if (heroTitle.length) gsap.from(heroTitle, { y: 18, opacity: 0, duration: 0.8, ease: 'power2.out' });
      if (heroSub.length) gsap.from(heroSub, { y: 14, opacity: 0, duration: 0.8, delay: 0.1, ease: 'power2.out' });
      if (heroCta.length) gsap.from(heroCta, { y: 12, opacity: 0, duration: 0.8, delay: 0.2, ease: 'power2.out', stagger: 0.1 });
      if (cards.length) gsap.from(cards, { y: 18, opacity: 0, duration: 0.7, delay: 0.25, ease: 'power2.out', stagger: 0.15 });
    });
    return () => ctx.revert();
  }, [activePage]);

  const openComments = (chapter) => {
    setActiveChapter(chapter);
    setIsCommentsOpen(true);
  };

  const closeComments = () => {
    setIsCommentsOpen(false);
    setCommentInput('');
    setCommentName('');
  };

  const postComment = () => {
    const text = commentInput.trim();
    const name = commentName.trim() || 'Anonymous';
    if (!text) return;
    setCommentsByChapter((prev) => ({
      ...prev,
      [activeChapter]: [...(prev[activeChapter] || []), { name, text, date: new Date().toISOString() }],
    }));
    setCommentInput('');
  };

  const submitRating = () => {
    if (currentRating === 0) {
      alert('Select stars first!');
      return;
    }
    const rating = `${currentRating}.0`;
    localStorage.setItem('storyRating', rating);
    setDisplayRating(rating);
    setIsRatingOpen(false);
  };

  return (
    <div className="min-h-screen bg-premium-cream text-premium-charcoal dark:bg-zinc-950 dark:text-zinc-100">
      <Sidebar isOpen={isNavOpen} onClose={() => setIsNavOpen((prev) => !prev)} />
      <SiteHeader onToggleNav={() => setIsNavOpen((prev) => !prev)} />

      {activePage === 'index' && (
        <main>
          <HeroSection isDark={isDark} />
          <RecentUpload />
          <ImageShowcase />
        </main>
      )}

      {activePage === 'reading' && (
        <ReadingPage
          storyId={activeStoryId}
          dummyChapters={chapters}
          displayRating={displayRating}
          isSaved={isSaved}
          onOpenRating={() => setIsRatingOpen(true)}
          onToggleSave={() => setIsSaved((prev) => !prev)}
          onSortToggle={() => setIsReversed((prev) => !prev)}
          onOpenComments={openComments}
          onBack={() => (window.location.hash = '#index')}
          isReversed={isReversed}
        />
      )}

      {activePage === 'chapter-reader' && (
        <ChapterReader chapterId={activeChapterId} onBack={() => window.history.back()} />
      )}

      {activePage === 'help' && <HelpCenter />}
      {activePage === 'about' && <About />}
      {activePage === 'contact' && <Contact />}
      {activePage === 'latest' && <LatestUpdates />}

      <Footer />
      <ThemeToggle isDark={isDark} onToggle={() => setIsDark((prev) => !prev)} />
      <FabPlay onClick={() => (window.location.hash = '#reading')} />

      <CommentsSheet
        isOpen={isCommentsOpen}
        activeChapter={activeChapter}
        comments={commentsByChapter[activeChapter]}
        inputValue={commentInput}
        onInputChange={(event) => setCommentInput(event.target.value)}
        nameValue={commentName}
        onNameChange={(event) => setCommentName(event.target.value)}
        onSubmit={postComment}
        onClose={closeComments}
      />
      <RatingModal
        isOpen={isRatingOpen}
        currentRating={currentRating}
        onSetRating={setCurrentRating}
        onSubmit={submitRating}
      />
      <ComingSoonModal isOpen={isComingSoonOpen} onClose={() => setIsComingSoonOpen(false)} />
    </div>
  );
}
