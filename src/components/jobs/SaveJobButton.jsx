import { Tooltip } from '@mui/material';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import { useJobContext } from '../../context/JobContext';

export default function SaveJobButton({ job, size = 'medium' }) {
  const { toggleSaveJob, isJobSaved } = useJobContext();
  const saved = isJobSaved(job.id);
  const iconSize = size === 'small' ? 18 : 22;

  return (
    <Tooltip title={saved ? 'Remove from saved' : 'Save job'}>
      <button
        onClick={(e) => { e.stopPropagation(); toggleSaveJob(job); }}
        className={`p-2 rounded-xl transition-all duration-200 ${saved ? 'text-blue-600 bg-blue-50 hover:bg-blue-100' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'}`}
      >
        {saved ? <BookmarkIcon style={{ fontSize: iconSize }} /> : <BookmarkBorderIcon style={{ fontSize: iconSize }} />}
      </button>
    </Tooltip>
  );
}
