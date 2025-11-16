import { usePatientStore } from "../store";
import PatientDetail from "./PatientDetail";
const PatientsList = () => {
  const { patients } = usePatientStore();
  return (
    <div className="md:w-1/2 lg:w-3/5 md:h-screen overflow-y-scroll ">
        {patients.length ? (
            <>
              <h2 className="font-bold text-3xl text-center">Listado de pacientes</h2>
              <p className="text-xl mt-5 mb-10 text-center">
                  Administra tus {''}
                  <span className="text-purple-400 font-bold">Pacientes y Citas</span>
              </p>
              {patients.map(patient => (
                <PatientDetail key={patient.id} patient={patient} />
              ))}
            </>
        ): (
           <>
            <h2 className="font-bold text-3xl text-center">No hay pacientes</h2>
            <p className="text-xl mt-5 mb-10 text-center">
                  Comienza agregando Pacientes {''}
                  <span className="text-purple-400 font-bold">y apareceran en este lugar</span>
            </p>
           </>
        )}
    </div>
  );
};

export default PatientsList;
