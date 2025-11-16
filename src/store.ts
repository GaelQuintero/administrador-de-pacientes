import { create } from 'zustand' //Nos ayuda a crear un store
import type { DrafPatient, Patient } from './types'
import { devtools } from 'zustand/middleware'
import { v4 as generateId } from 'uuid'
import { toast } from 'react-toastify'

type PatientState = {
    patients: Patient[]
    activeId: Patient['id']
    addPatient: (data: DrafPatient) => void
    deletePatient: (id: Patient['id']) => void
    getPatientById: (id: Patient['id']) => void
    updatePatient: (data: DrafPatient) => void
}

//Funcion para crear un paciente con ID
const createPatient = (patient: DrafPatient): Patient => {
    return { ...patient, id: generateId() }
}

const initialPatient = () => {
    const localStoragePatients = localStorage.getItem('patients')
    return localStoragePatients ? JSON.parse(localStoragePatients) : []
}

//Con zustand normalmente en los nombres se usa Store
//Aqui se colocaran states o funciones de flecha que modificaran el State
//Para escribir en algun state se usa set siempre
//()(devtools()) es necesario para poder usar la herramienta de redux DevTools para ver los state de la aplicación
export const usePatientStore = create<PatientState>()(
    devtools((set) => ({
        patients: initialPatient(),
        activeId: '',
        addPatient: (data) => {
            const newPatient = createPatient(data)
            //Al set se le pasa state para poder recuperar algun state
            set((state) => ({
                patients: [...state.patients, newPatient]
            }))
            toast.success("El paciente se ha agregado correctamente!");
        },
        deletePatient: (id) => {
            set((state) => ({
                patients: state.patients.filter(patient => patient.id !== id)
            }))
             toast.success("El paciente se ha eliminado correctamente!");
        },
        getPatientById: (id) => {
            set(() => ({
                activeId: id
            }))
        },
        updatePatient: (data) => {
            set((state) => ({
                patients: state.patients.map(patient => patient.id === state.activeId ? { id: state.activeId, ...data } : patient),
                activeId: ''
            }))
             toast.success("El paciente se ha actualizado correctamente!");
        }

    })))