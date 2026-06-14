import { type VoteType } from '../../types/votes';
import css from './VoteOptions.module.css';

interface VoteOptionsProps {
  onVote: (type: VoteType) => void;
  onReset: () => void;
  canReset: boolean;
}

const VoteOptions = ({ onVote, onReset, canReset }: VoteOptionsProps) => {
  const voteTypes: VoteType[] = ['good', 'neutral', 'bad'];
  const labels: Record<VoteType, string> = {
    good: 'Good',
    neutral: 'Neutral',
    bad: 'Bad',
  };

  return (
    <div className={css.container}>
      {voteTypes.map((type) => (
        <button
          key={type}
          className={css.button}
          onClick={() => onVote(type)}
        >
          {labels[type]}
        </button>
      ))}
      {canReset && (
        <button className={css.reset} onClick={onReset}>
          Reset Votes
        </button>
      )}
    </div>
  );
};

export default VoteOptions;
