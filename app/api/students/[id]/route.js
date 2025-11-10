import { students } from '../route';

export async function PUT(req, { params }) {
  const id = parseInt(params.id);
  const body = await req.json();
  const { name, age } = body;

  const index = students.findIndex((s) => s.id === id);
  if (index === -1) {
    return Response.json({ error: 'Student not found' }, { status: 404 });
  }

  if (!name || typeof age !== 'number' || age < 1) {
    return Response.json({ error: 'Invalid name or age' }, { status: 400 });
  }

  students[index] = { id, name, age };
  return Response.json(students[index]);
}

export async function DELETE(_, { params }) {
  const id = parseInt(params.id);
  const index = students.findIndex((s) => s.id === id);
  if (index === -1) {
    return Response.json({ error: 'Student not found' }, { status: 404 });
  }

  const deleted = students.splice(index, 1);
  return Response.json(deleted[0]);
}