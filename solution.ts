interface Student {
  name: string;
  group: string;
  examScore: number;
  projectScore: number;
  status: string;
}

interface Result {
  name: string;
  group: string;
  examScore: number;
  projectScore: number;
  status: string;
  percentage: number;
  grade: string;
}

const parseStudent = (line: string): Student => {
  const parts = line.split(',').map(p => p.trim());
  return {
    name: parts[0],
    group: parts[1],
    examScore: parseInt(parts[2]),
    projectScore: parseInt(parts[3]),
    status: parts[4]
  };
};

const isAdmitted = (student: Student): boolean => 
  student.status === "допущен";

export { Student, Result, parseStudent, isAdmitted };
