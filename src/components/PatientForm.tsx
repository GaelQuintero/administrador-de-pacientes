import { useForm } from "react-hook-form";
import ErrorMessage from "./ErrorMessage";
import type { DrafPatient } from "../types";
import { usePatientStore } from "../store";
import { useEffect } from "react";
const PatientForm = () => {
  const { patients, addPatient, activeId, updatePatient } = usePatientStore();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<DrafPatient>();

  useEffect(() => {
    if (activeId) {
      const activePatient = patients.find((patient) => patient.id === activeId);
      if (activePatient) {
        setValue("name", activePatient.name);
        setValue("caretaker", activePatient.caretaker);
        setValue("email", activePatient.email);
        setValue("date", activePatient.date);
        setValue("symptoms", activePatient.symptoms);
      }
    }
  }, [activeId, patients, setValue]);

  const registerPatient = (data: DrafPatient) => {
    if(activeId) {
      updatePatient(data)
    } else {
      addPatient(data);
    }
    reset();
  };
  return (
    <div className="md:w-1/2 lg:w-2/5 mx-5">
      <h2 className="font-black text-3xl text-center">Seguimiento Pacientes</h2>

      <p className="text-lg mt-5 text-center mb-10">
        Añade Pacientes y {""}
        <span className="text-purple-400 font-bold">Administralos</span>
      </p>

      {/* Aqui se pasa el handleSubmit que proporciona useForm y se pasa como parametro la nueva funcion que hace la logica del form */}
      <form
        className="bg-white dark:bg-zinc-800 shadow-md rounded-lg py-10 px-5 mb-10"
        noValidate
        onSubmit={handleSubmit(registerPatient)}
      >
        <div className="mb-5">
          <label htmlFor="name" className="text-sm uppercase font-bold">
            Paciente
          </label>
          <input
            id="name"
            className="w-full p-3  border border-gray-100 dark:border-gray-500 rounded-md "
            type="text"
            placeholder="Nombre del Paciente"
            {...register("name", {
              required: "El nombre del Paciente es obligatorio",
            })}
          />
          {errors.name && (
            //Cuando se quiera mostrar el error siempre hay que pasarlo como string, se puede usar as string o toString()
            <ErrorMessage message={errors.name?.message as string} />
          )}
        </div>

        <div className="mb-5">
          <label htmlFor="caretaker" className="text-sm uppercase font-bold">
            Propietario
          </label>
          <input
            id="caretaker"
            className="w-full p-3  border border-gray-100 dark:border-gray-500 rounded-md "
            type="text"
            placeholder="Nombre del Propietario"
            {...register("caretaker", {
              required: "El Propietario es obligatorio",
            })}
          />
          {errors.caretaker && (
            //Cuando se quiera mostrar el error siempre hay que pasarlo como string, se puede usar as string o toString()
            <ErrorMessage message={errors.caretaker?.message as string} />
          )}
        </div>

        <div className="mb-5">
          <label htmlFor="email" className="text-sm uppercase font-bold">
            E-mail
          </label>
          <input
            id="email"
            className="w-full p-3  border border-gray-100 dark:border-gray-500 rounded-md "
            type="email"
            placeholder="E-mail de Registro"
            {...register("email", {
              required: "El E-mail es obligatorio",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "El E-mail no es válido",
              },
            })}
          />
          {errors.email && (
            //Cuando se quiera mostrar el error siempre hay que pasarlo como string, se puede usar as string o toString()
            <ErrorMessage message={errors.email?.message as string} />
          )}
        </div>

        <div className="mb-5">
          <label htmlFor="date" className="text-sm uppercase font-bold">
            Fecha Alta
          </label>
          <input
            id="date"
            className="w-full p-3  border border-gray-100 dark:border-gray-500 rounded-md "
            type="date"
            {...register("date", {
              required: "La fecha de alta es obligatoria",
            })}
          />
          {errors.date && (
            //Cuando se quiera mostrar el error siempre hay que pasarlo como string, se puede usar as string o toString()
            <ErrorMessage message={errors.date?.message as string} />
          )}
        </div>

        <div className="mb-5">
          <label htmlFor="symptoms" className="text-sm uppercase font-bold">
            Síntomas
          </label>
          <textarea
            id="symptoms"
            className="w-full p-3  border border-gray-100 dark:border-gray-500 rounded-md "
            placeholder="Síntomas del paciente"
            {...register("symptoms", {
              required: "Los sintomas son obligatorios",
            })}
          ></textarea>
          {errors.symptoms && (
            //Cuando se quiera mostrar el error siempre hay que pasarlo como string, se puede usar as string o toString()
            <ErrorMessage message={errors.symptoms?.message as string} />
          )}
        </div>

        <input
          type="submit"
          className="bg-purple-600 w-full p-3 text-white uppercase font-bold hover:bg-purple-700 cursor-pointer transition-colors rounded-md"
          value={activeId ? 'Editar Paciente' : 'Guardar Paciente'}
        />
      </form>
    </div>
  );
};

export default PatientForm;
