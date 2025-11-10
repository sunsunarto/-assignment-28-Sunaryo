let students = [
  { id: 1, name: 'Alice', age: 20 },
  { id: 2, name: 'Bob', age: 22 },
];
let idCounter = 1;

export async function GET() {
  return Response.json(students);
}

export async function POST(req) {
  const body = await req.json();
  const { name, age } = body;

  if (!name || typeof age !== 'number' || age < 1) {
    return Response.json({ error: 'Invalid name or age' }, { status: 400 });
  }

  const newStudent = { id: idCounter++, name, age };
  students.push(newStudent);
  return Response.json(newStudent, { status: 201 });
}

// Export shared data for [id]/route.js
export { students };
