# TypeScript

A set of examples I use to practise TypeScript, starting with basic types and moving towards more involved ways of describing and organizing code.

The folders cover:

- Basic types, annotations, and type inference
- Objects, interfaces, aliases, and union types
- Classes and object-oriented programming
- Generics and enums
- Advanced and utility types
- Modules and imports

## Running an example

You'll need Node.js and the TypeScript compiler. If TypeScript isn't installed yet:

```bash
npm install -g typescript
```

Then move into a topic folder, compile a file, and run the JavaScript output. For example:

```bash
cd classes_oop
tsc class.ts
node class.js
```

Use a filename that actually exists in the folder you're working in. The examples are split by topic so it's easy to focus on one concept at a time.
