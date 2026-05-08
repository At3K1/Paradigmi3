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

const calculatePercentage = (maxScore: number, student: Student): number => 
  Math.round(((student.examScore + student.projectScore) / maxScore) * 100);

const getGrade = (percentage: number): string => {
  if (percentage >= 90) return "Отлично";
  if (percentage >= 75) return "Хорошо";
  if (percentage >= 60) return "Удовлетворительно";
  return "Неудовлетворительно";
};

const createResult = (maxScore: number, student: Student): Result => {
  const percentage = calculatePercentage(maxScore, student);
  return {
    name: student.name,
    group: student.group,
    examScore: student.examScore,
    projectScore: student.projectScore,
    status: student.status,
    percentage,
    grade: getGrade(percentage)
  };
};

const formatResult = (result: Result): string =>
  `${result.name}, ${result.group}, ${result.examScore}, ${result.projectScore}, ${result.status}, ${result.percentage}%, ${result.grade}`;

const processStudents = (maxScore: number, lines: string[]): string[] =>
  lines
    .map(parseStudent)
    .filter(isAdmitted)
    .map(student => createResult(maxScore, student))
    .map(formatResult);

const main = async (): Promise<void> => {
  const readline = require('readline');
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: false
  });

  let maxScore: number = 0;
  const lines: string[] = [];
  let isFirstLine = true;

  for await (const line of rl) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    if (isFirstLine) {
      maxScore = parseInt(trimmed);
      isFirstLine = false;
    } else {
      lines.push(trimmed);
    }
  }

  const results = processStudents(maxScore, lines);
  results.forEach(result => console.log(result));
};

main().catch(console.error);

export { Student, Result, parseStudent, isAdmitted, calculatePercentage, getGrade, createResult, formatResult, processStudents };
