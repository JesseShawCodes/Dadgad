import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpinner } from '@fortawesome/free-solid-svg-icons';

type LoadingProps = {
  message?: string;
};

export default function Loading({ message = 'Loading...' }: LoadingProps) {
  return (
    <div className="text-center container loading mb-4">
      {message}
      <FontAwesomeIcon icon={faSpinner} className="fa-spin" />
    </div>
  );
}
