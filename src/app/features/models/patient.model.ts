export interface PatientList {
    patientId: number;
    fullName: string;
}
export interface PatientDetail {
    patientId: number;
    fullName: string;
    email: string;
    city: string;
    phoneNumber: string;
    dateOfBirth:string;
}
export interface AddPatient {
    firstName: string;
    lastName: string;
    email: string;
    gender: string;
    city: string;
    phoneNumber: string;
    dateOfBirth: string;
}
export interface UpdatePatient {
    firstName: string;
    lastName: string;
    email: string;
    city: string;
    phoneNumber: string;
    dateOfBirth: string;
}