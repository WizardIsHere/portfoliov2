import { create } from 'zustand';
import useLenisStore from './lenis.js';

const STORAGE_KEY = 'view-mode';
const readInitial = () => {
    if (typeof window === 'undefined') return false;
    try {
        return window.localStorage.getItem(STORAGE_KEY) === 'recruiter';
    } catch {
        return false;
    }
};

// Overlay timeline (ms): the cover slides in, the page swaps underneath while
// it's fully covered, the cover holds long enough to read, then slides away.
const SWAP_AT = 700; // cover fully in (0.65s slide)
const REVEAL_AT = 3300; // long enough to read every line
const OUT_MS = 650; // cover slide-out
let timers = [];
const clearTimers = () => {
    timers.forEach(clearTimeout);
    timers = [];
};

const toTop = () => {
    const lenis = useLenisStore.getState().lenis;
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
};

// Two audiences, one site: the full site for a developer with ten minutes,
// recruiter mode (RecruiterSummary.jsx) for someone skimming fifty tabs.
const useViewModeStore = create((set, get) => ({
    recruiterMode: readInitial(),
    // 'to-recruiter' | 'to-dev' while a switch animates (ModeTransition.jsx)
    transition: null,
    // 'cover' while the overlay comes in and holds, 'reveal' while it leaves
    phase: null,
    swapped: false,

    toggle: () => {
        const next = !get().recruiterMode;
        set({ recruiterMode: next });
        try {
            window.localStorage.setItem(STORAGE_KEY, next ? 'recruiter' : 'full');
        } catch {
            // storage can be blocked; the mode still switches for this visit
        }
    },

    // The switch the Nav button uses: animated, unless reduced motion is on.
    switchMode: () => {
        if (get().transition) return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) {
            get().toggle();
            toTop();
            return;
        }
        set({ transition: get().recruiterMode ? 'to-dev' : 'to-recruiter', phase: 'cover', swapped: false });
        timers.push(
            setTimeout(() => {
                get().toggle();
                toTop();
                set({ swapped: true });
            }, SWAP_AT),
            setTimeout(() => get().finishSwitch(), REVEAL_AT)
        );
    },

    // Skip (click or key on the overlay) or the end of the hold: make sure the
    // page has swapped, then slide the cover away.
    finishSwitch: () => {
        if (!get().transition || get().phase === 'reveal') return;
        clearTimers();
        if (!get().swapped) {
            get().toggle();
            toTop();
        }
        set({ phase: 'reveal', swapped: true });
        timers.push(setTimeout(() => set({ transition: null, phase: null }), OUT_MS));
    },
}));

export default useViewModeStore;
