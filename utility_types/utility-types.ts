interface Person {
  name: string;
  age: number;
}

type PartialPerson = Partial<Person>;
type ReadOnlyPerson = Readonly<Person>;
type NameOnly = Pick<Person, "name">;
