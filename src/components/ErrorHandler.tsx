import { memo } from 'react';

interface ErrorProps {
  errorData: Error;
}

function getMessage(message: string): string {
  switch (message) {
    case '404':
      return 'Page not found';
    case '400':
      return 'Bad request';
    case '500':
      return 'Server error, try again later';
    default:
      return message;
  }
}

function ErrorHandler({ errorData }: ErrorProps) {
  return (
    <div className="text-center">
      <p className="error-message">{getMessage(errorData.message)}</p>
      <button onClick={() => window.location.reload()}>Reload Page</button>
    </div>
  );
}

export default memo(ErrorHandler);
