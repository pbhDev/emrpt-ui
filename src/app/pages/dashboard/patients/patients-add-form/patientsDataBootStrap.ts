import { forkJoin, Observable } from 'rxjs';
import { PatientDto, PatientService } from '../../../../core/patient.service';

// --- Mock Data Configuration ---

const mockInsurances = [
  { name: 'Blue Shield', insuranceType: 'PPO' },
  { name: 'Aetna', insuranceType: 'HMO' },
  { name: 'Cigna', insuranceType: 'PPO' },
  { name: 'United Healthcare', insuranceType: 'EPO' },
  { name: 'Kaiser Permanente', insuranceType: 'HMO' }
];

const mockPhysicians = [
  { jobTitle: 'MD', firstName: 'Eleanor', lastName: 'Vance' },
  { jobTitle: 'DO', firstName: 'Theodora', lastName: 'Crain' },
  { jobTitle: 'MD', firstName: 'Steven', lastName: 'Rogers' }
];

// --- Helper Functions ---

const getRandomItem = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const randomDate = (start: Date, end: Date): string => {
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return date.toISOString().split('T')[0]; // Format as YYYY-MM-DD
};

// --- Mock Patient Data Array ---

const mockPatients: {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  email: string;
  phoneNumber: string;
  addressLine1: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  status: string;
  consentSigned: boolean;
  insuranceID: string;
  insurances: ({ name: string; insuranceType: string })[];
  physicianJobTitle: string;
  physicianFirstName: string;
  physicianLastName: string;
  middleName: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  preferredLanguage: string;
  notes: string
}[] = [
  { firstName: 'Liam', lastName: 'Johnson', dateOfBirth: randomDate(new Date(1980, 0, 1), new Date(2002, 0, 1)), gender: 'MALE', email: 'liam.j@example.com', phoneNumber: '212-555-0101', addressLine1: '123 Maple St', city: 'New York', state: 'NY', zipCode: '10001', country: 'USA', status: 'ACTIVE', consentSigned: true },
  { firstName: 'Olivia', lastName: 'Williams', dateOfBirth: randomDate(new Date(1975, 0, 1), new Date(1995, 0, 1)), gender: 'FEMALE', email: 'olivia.w@example.com', phoneNumber: '310-555-0102', addressLine1: '456 Oak Ave', city: 'Los Angeles', state: 'CA', zipCode: '90001', country: 'USA', status: 'ACTIVE', consentSigned: true },
  { firstName: 'Noah', lastName: 'Brown', dateOfBirth: randomDate(new Date(1990, 0, 1), new Date(2005, 0, 1)), gender: 'MALE', email: 'noah.b@example.com', phoneNumber: '312-555-0103', addressLine1: '789 Pine Ln', city: 'Chicago', state: 'IL', zipCode: '60601', country: 'USA', status: 'ACTIVE', consentSigned: false },
  { firstName: 'Emma', lastName: 'Jones', dateOfBirth: randomDate(new Date(1988, 0, 1), new Date(2000, 0, 1)), gender: 'FEMALE', email: 'emma.j@example.com', phoneNumber: '713-555-0104', addressLine1: '101 Birch Rd', city: 'Houston', state: 'TX', zipCode: '77001', country: 'USA', status: 'ACTIVE', consentSigned: true },
  { firstName: 'Oliver', lastName: 'Garcia', dateOfBirth: randomDate(new Date(1965, 0, 1), new Date(1985, 0, 1)), gender: 'MALE', email: 'oliver.g@example.com', phoneNumber: '602-555-0105', addressLine1: '212 Cedar Blvd', city: 'Phoenix', state: 'AZ', zipCode: '85001', country: 'USA', status: 'ACTIVE', consentSigned: true },
  { firstName: 'Ava', lastName: 'Miller', dateOfBirth: randomDate(new Date(1992, 0, 1), new Date(2003, 0, 1)), gender: 'FEMALE', email: 'ava.m@example.com', phoneNumber: '215-555-0106', addressLine1: '321 Elm St', city: 'Philadelphia', state: 'PA', zipCode: '19101', country: 'USA', status: 'ACTIVE', consentSigned: false },
  { firstName: 'Elijah', lastName: 'Davis', dateOfBirth: randomDate(new Date(1985, 0, 1), new Date(1998, 0, 1)), gender: 'MALE', email: 'elijah.d@example.com', phoneNumber: '210-555-0107', addressLine1: '432 Spruce Way', city: 'San Antonio', state: 'TX', zipCode: '78201', country: 'USA', status: 'ACTIVE', consentSigned: true },
  { firstName: 'Sophia', lastName: 'Rodriguez', dateOfBirth: randomDate(new Date(1979, 0, 1), new Date(1999, 0, 1)), gender: 'FEMALE', email: 'sophia.r@example.com', phoneNumber: '858-555-0108', addressLine1: '543 Willow Dr', city: 'San Diego', state: 'CA', zipCode: '92101', country: 'USA', status: 'ACTIVE', consentSigned: true },
  { firstName: 'James', lastName: 'Martinez', dateOfBirth: randomDate(new Date(1995, 0, 1), new Date(2004, 0, 1)), gender: 'MALE', email: 'james.m@example.com', phoneNumber: '214-555-0109', addressLine1: '654 Aspen Ct', city: 'Dallas', state: 'TX', zipCode: '75201', country: 'USA', status: 'ACTIVE', consentSigned: true },
  { firstName: 'Isabella', lastName: 'Hernandez', dateOfBirth: randomDate(new Date(1983, 0, 1), new Date(2001, 0, 1)), gender: 'FEMALE', email: 'isabella.h@example.com', phoneNumber: '408-555-0110', addressLine1: '765 Redwood Pkwy', city: 'San Jose', state: 'CA', zipCode: '95101', country: 'USA', status: 'ACTIVE', consentSigned: false },
  { firstName: 'Benjamin', lastName: 'Lopez', dateOfBirth: randomDate(new Date(1970, 0, 1), new Date(1990, 0, 1)), gender: 'MALE', email: 'ben.l@example.com', phoneNumber: '512-555-0111', addressLine1: '876 Sequoia Ave', city: 'Austin', state: 'TX', zipCode: '78701', country: 'USA', status: 'ACTIVE', consentSigned: true },
  { firstName: 'Mia', lastName: 'Gonzalez', dateOfBirth: randomDate(new Date(1998, 0, 1), new Date(2006, 0, 1)), gender: 'FEMALE', email: 'mia.g@example.com', phoneNumber: '904-555-0112', addressLine1: '987 Palm Cir', city: 'Jacksonville', state: 'FL', zipCode: '32201', country: 'USA', status: 'ACTIVE', consentSigned: true },
  { firstName: 'Lucas', lastName: 'Wilson', dateOfBirth: randomDate(new Date(1981, 0, 1), new Date(1996, 0, 1)), gender: 'MALE', email: 'lucas.w@example.com', phoneNumber: '415-555-0113', addressLine1: '111 Magnolia Ln', city: 'San Francisco', state: 'CA', zipCode: '94101', country: 'USA', status: 'ACTIVE', consentSigned: true },
  { firstName: 'Amelia', lastName: 'Anderson', dateOfBirth: randomDate(new Date(1993, 0, 1), new Date(2002, 0, 1)), gender: 'FEMALE', email: 'amelia.a@example.com', phoneNumber: '317-555-0114', addressLine1: '222 Dogwood St', city: 'Indianapolis', state: 'IN', zipCode: '46201', country: 'USA', status: 'ACTIVE', consentSigned: false },
  { firstName: 'Henry', lastName: 'Thomas', dateOfBirth: randomDate(new Date(1978, 0, 1), new Date(1993, 0, 1)), gender: 'MALE', email: 'henry.t@example.com', phoneNumber: '614-555-0115', addressLine1: '333 Holly Rd', city: 'Columbus', state: 'OH', zipCode: '43201', country: 'USA', status: 'ACTIVE', consentSigned: true },
  { firstName: 'Harper', lastName: 'Taylor', dateOfBirth: randomDate(new Date(1999, 0, 1), new Date(2007, 0, 1)), gender: 'FEMALE', email: 'harper.t@example.com', phoneNumber: '704-555-0116', addressLine1: '444 Juniper Ave', city: 'Charlotte', state: 'NC', zipCode: '28201', country: 'USA', status: 'ACTIVE', consentSigned: true },
  { firstName: 'Alexander', lastName: 'Moore', dateOfBirth: randomDate(new Date(1986, 0, 1), new Date(1997, 0, 1)), gender: 'MALE', email: 'alex.m@example.com', phoneNumber: '206-555-0117', addressLine1: '555 Cypress Ct', city: 'Seattle', state: 'WA', zipCode: '98101', country: 'USA', status: 'ACTIVE', consentSigned: true },
  { firstName: 'Evelyn', lastName: 'Jackson', dateOfBirth: randomDate(new Date(1991, 0, 1), new Date(2000, 0, 1)), gender: 'FEMALE', email: 'evelyn.j@example.com', phoneNumber: '303-555-0118', addressLine1: '666 Fir Blvd', city: 'Denver', state: 'CO', zipCode: '80201', country: 'USA', status: 'ACTIVE', consentSigned: true },
  { firstName: 'Daniel', lastName: 'White', dateOfBirth: randomDate(new Date(1972, 0, 1), new Date(1992, 0, 1)), gender: 'MALE', email: 'daniel.w@example.com', phoneNumber: '617-555-0119', addressLine1: '777 Pinecone Dr', city: 'Boston', state: 'MA', zipCode: '02101', country: 'USA', status: 'ACTIVE', consentSigned: false },
  { firstName: 'Abigail', lastName: 'Harris', dateOfBirth: randomDate(new Date(1996, 0, 1), new Date(2005, 0, 1)), gender: 'FEMALE', email: 'abigail.h@example.com', phoneNumber: '202-555-0120', addressLine1: '888 Cherry Ln', city: 'Washington', state: 'DC', zipCode: '20001', country: 'USA', status: 'ACTIVE', consentSigned: true },
].map(p => {
  const physician = getRandomItem(mockPhysicians);
  const insurance = getRandomItem(mockInsurances);
  return {
    ...p,
    insuranceID: insurance.name,
    insurances: [insurance],
    physicianJobTitle: physician.jobTitle,
    physicianFirstName: physician.firstName,
    physicianLastName: physician.lastName,
    middleName: String.fromCharCode(65 + Math.floor(Math.random() * 26)),
    emergencyContactName: 'Jane Doe',
    emergencyContactPhone: '555-555-5555',
    preferredLanguage: 'English',
    notes: 'Initial patient record created via bootstrap.'
  };
});

/**
 * Creates 20 mock patients using the provided PatientService.
 * @param patientService The service to use for creating patients.
 * @returns An Observable that emits an array of the created PatientDtos when all are complete.
 */
export function bootstrapPatients(patientService: PatientService): Observable<PatientDto[]> {
  console.log('Bootstrapping 20 mock patients...');

  const createPatientObservables = mockPatients.map(patientData =>
    patientService.create(patientData as PatientDto)
  );

  // Use forkJoin to execute all creation requests in parallel and wait for all to complete.
  return forkJoin(createPatientObservables);
}
