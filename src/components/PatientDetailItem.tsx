
type PatientDetailItemProps = {
    label: string
    content: string
}
const PatientDetailItem = ({label, content}: PatientDetailItemProps) => {
  return (
    <p className="font-bold mb-3 text-gray-400 uppercase">
      {label}: {""}
      <span className="font-normal normal-case">{content}</span>
    </p>
  );
};

export default PatientDetailItem;
