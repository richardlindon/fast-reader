import { Modal } from '../ui/Modal/Modal';
import styles from './InfoModal.module.css';

interface InfoModalProps {
  onClose: () => void;
}

export function InfoModal({ onClose }: InfoModalProps) {
  return (
    <Modal title="What is FastReader?" onClose={onClose} width={580}>
      <div className={styles.content}>

        <p className={styles.lead}>
          FastReader uses a technique called <strong>Rapid Serial Visual Presentation (RSVP)</strong> —
          words are shown one at a time at a fixed point on screen, so your eyes never have to move.
          This removes two of the biggest time-costs in traditional reading: left-to-right eye scanning
          and the return sweep to the next line.
        </p>

        <div className={styles.statRow}>
          <div className={styles.stat}>
            <span className={styles.statNum}>200</span>
            <span className={styles.statLabel}>avg. WPM reading</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>600+</span>
            <span className={styles.statLabel}>achievable with practice</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>~130</span>
            <span className={styles.statLabel}>avg. WPM speaking</span>
          </div>
        </div>

        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>The main barrier: subvocalization</h3>
          <p className={styles.body}>
            Most people read at roughly speaking speed — around 130–180 WPM — because they
            mentally <em>"hear"</em> every word as they read it. This inner voice, called
            subvocalization, runs through the brain's phonological loop: the same system used
            for speech. It creates an artificial ceiling that has nothing to do with how fast
            your visual system can actually decode words.
          </p>
          <p className={styles.body}>
            The goal of speed reading is to decouple recognition from sound. Your visual cortex
            can identify a word's meaning in under 150ms without any phonological processing.
            Meaning is built in semantic regions of the brain — the inner voice is just a habit,
            not a requirement.
          </p>
        </section>

        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>How to quiet the inner voice</h3>
          <ul className={styles.tips}>
            <li>
              <span className={styles.tipIcon}>◆</span>
              <div>
                <strong>Occupy the phonological channel.</strong> Hum quietly, count "1-2-3"
                in your head, or silently repeat a neutral syllable like "the-the-the" while
                reading. This gives your inner voice something else to do and stops it
                shadowing the words.
              </div>
            </li>
            <li>
              <span className={styles.tipIcon}>◆</span>
              <div>
                <strong>Focus on meaning, not pronunciation.</strong> Instead of "hearing" a word,
                ask what image or concept it triggers. Shift your attention to the feeling or
                idea each word evokes rather than its sound.
              </div>
            </li>
            <li>
              <span className={styles.tipIcon}>◆</span>
              <div>
                <strong>Relax your jaw, lips and throat.</strong> Subvocalization often involves
                micro-movements in the speech muscles. Consciously releasing tension there
                weakens the habit over time.
              </div>
            </li>
            <li>
              <span className={styles.tipIcon}>◆</span>
              <div>
                <strong>Trust the blur.</strong> At higher speeds you will feel like you're not
                quite "reading" — words wash over you. That sensation is normal and is actually
                your subconscious processing language without the inner voice. Resist the urge
                to slow down and narrate.
              </div>
            </li>
          </ul>
        </section>

        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Getting started</h3>
          <ul className={styles.tips}>
            <li>
              <span className={styles.tipIcon}>◇</span>
              <div>
                <strong>Start at 150–250 WPM</strong> — close to your natural pace — then nudge
                up by 50 WPM increments as comprehension stays comfortable.
              </div>
            </li>
            <li>
              <span className={styles.tipIcon}>◇</span>
              <div>
                <strong>Use familiar material first.</strong> Content you already know well
                (news, blogs, light fiction) lets you practise the technique without the extra
                cognitive load of learning new concepts simultaneously.
              </div>
            </li>
            <li>
              <span className={styles.tipIcon}>◇</span>
              <div>
                <strong>Keep sessions short.</strong> RSVP demands focused attention. 10–15
                minutes of deliberate practice beats a 45-minute session where concentration
                fades. Stop before fatigue sets in.
              </div>
            </li>
            <li>
              <span className={styles.tipIcon}>◇</span>
              <div>
                <strong>Check comprehension after each session.</strong> Pause and summarise
                what you just read in your own words. If recall is thin, drop the speed slightly
                rather than pushing through.
              </div>
            </li>
          </ul>
        </section>

        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>The red letter</h3>
          <p className={styles.body}>
            The highlighted character in each word marks the <strong>Optimal Recognition Point
            (ORP)</strong> — the position where the eye naturally lands to decode the whole word
            in a single fixation. By anchoring every word at the same horizontal position on
            screen, your eyes stay completely still and your brain can focus entirely on meaning.
          </p>
        </section>

      </div>
    </Modal>
  );
}
