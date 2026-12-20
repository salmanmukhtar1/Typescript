# TypeScript Fundamentals

A hands-on collection of TypeScript examples and exercises covering the language's type system, type safety, object-oriented programming, and modular code organization.

## Learning Path

| Folder | Topic | Concepts |
|---|---|---|
| `intro/` | Introduction | Setup, compilation with `tsc`, running TypeScript with Node.js |
| `basic_types/` | Basic types | Primitives, arrays, and type checking |
| `typeannotations_inferece/` | Type annotations & inference | Explicit annotations, inference, function parameters, return types, `void` |
| `objects/` | Interfaces & objects | Object shapes, interfaces, optional properties |
| `type_aliases_union_types/` | Type aliases & unions | Custom aliases and union types |
| `classes_oop/` | Classes & OOP | Classes, constructors, access modifiers |
| `generics/` | Generics | Reusable type-safe functions and generic parameters |
| `enums/` | Enums | Named numeric constants |
| `advanced_types/` | Advanced types | Discriminated unions and type narrowing |
| `utility_types/` | Utility types | `Partial<T>`, `Readonly<T>`, `Pick<T, K>` |
| `modules/` | Modules | Organizing code with `export` and `import` |

## Prerequisites

- [Node.js](https://nodejs.org)
- [TypeScript](https://www.typescriptlang.org/) (install with `npm install -g typescript`)

## Compile and Run an Example

1. Navigate to a topic folder:

   ```bash
   cd classes_oop
   ```

2. Compile a TypeScript file:

   ```bash
   tsc class.ts
   ```

3. Run the generated JavaScript:

   ```bash
   node class.js
   ```

Use the filename that exists in the selected folder. The examples are organized by topic so you can explore the fundamentals before moving into more advanced TypeScript features.
