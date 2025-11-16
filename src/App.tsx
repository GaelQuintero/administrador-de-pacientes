import PatientForm from "./components/PatientForm"
import PatientsList from "./components/PatientsList"
import { ToastContainer } from "react-toastify"
import { usePatientStore } from "./store"
import { useEffect } from "react";

function App() {
const {patients} = usePatientStore();

useEffect(() => {
  localStorage.setItem('patients', JSON.stringify(patients))
},[patients])
  return (
    <>
       <div className="container mx-auto mt-20 ">
            <h1 className="font-bold text-5xl text-center md:w-2/3 md:mx-auto">
              Seguimiento de Pacientes {''}
              <span className="text-purple-400">Veterinaria</span>
            </h1>

            <div className="mt-12 md:flex">
                  <PatientForm />
                  <PatientsList />
            </div>
       </div>
       <ToastContainer />

    </>
  )
}

export default App
