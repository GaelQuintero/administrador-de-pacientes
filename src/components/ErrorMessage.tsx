import { ExclamationTriangleIcon } from "@heroicons/react/24/solid";

type ErrorMessageProps = {
  message: string;
};
const ErrorMessage = ({ message }: ErrorMessageProps) => {
  return (
    <>
      {message && (
        <div className="flex py-1 mt-2 gap-1 items-center text-red-400 ">
          <ExclamationTriangleIcon className="size-4" />
          <p className="font-bold">{message}</p>
        </div>
      )}
    </>
  );
};

export default ErrorMessage;
