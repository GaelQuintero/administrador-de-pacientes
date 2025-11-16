import type { Patient } from "../types";
import PatientDetailItem from "./PatientDetailItem";
import { formatDate } from "../helpers";
import { usePatientStore } from "../store";
type PatientDetailProps = {
  patient: Patient;
};

const PatientDetail = ({ patient }: PatientDetailProps) => {
  const { deletePatient, getPatientById } = usePatientStore();
  return (
    <div className="mx-5 my-10 px-5 py-10 bg-white dark:bg-zinc-800 shadow-md rounded-xl">
      <PatientDetailItem label="ID" content={patient.id} />
      <PatientDetailItem label="Nombre" content={patient.name} />
      <PatientDetailItem label="Propietario" content={patient.caretaker} />
      <PatientDetailItem label="E-mail" content={patient.email} />
      <PatientDetailItem
        label={"Fecha de alta"}
        content={formatDate(patient.date.toString())}
      />
      <PatientDetailItem label={"Sintomas"} content={patient.symptoms} />
      <div className="flex flex-col lg:flex-row justify-between mt-10 gap-3">
        <button onClick={() => getPatientById(patient.id)} className="bg-purple-600 py-2 px-10 uppercase font-bold rounded-md cursor-pointer hover:bg-purple-700">
          Editar
        </button>
        <button onClick={() => deletePatient(patient.id)} className="bg-red-600 py-2 px-10 uppercase font-bold rounded-md cursor-pointer hover:bg-red-700">
          Eliminar
        </button>
      </div>
    </div>
  );
};

export default PatientDetail;
