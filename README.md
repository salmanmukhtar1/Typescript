# TypeScript Fundamentals

A hands-on collection of TypeScript examples and exercises covering core language features, type safety, object-oriented programming, and modular architecture.

## Project Structure

| Folder | Topic | Key Concepts Covered |
| :--- | :--- | :--- |
| `intro/` | **Introduction** | Setup, basic compilation (`tsc`), and running TypeScript with Node.js |
| `basic_types/` | **Basic Types** | Primitives (`string`, `number`, `boolean`), arrays, and type checking |
| `typeannotations_inferece/` | **Type Annotations & Inference** | Explicit type annotations, automatic type inference, function parameters, return types, and `void` |
| `objects/` | **Interfaces & Objects** | Defining object shapes with `interface` and optional properties (`?`) |
| `type_aliases_union_types/` | **Type Aliases & Unions** | Custom `type` aliases and union types (`\|`) |
| `classes_oop/` | **Classes & OOP** | Classes, constructors, and access modifiers (`public`, `private`) |
| `generics/` | **Generics** | Reusable, type-safe functions using generic type parameters (`<T>`) |
| `enums/` | **Enums** | Defining named numeric constants with `enum` |
| `advanced_types/` | **Advanced Types** | Discriminated unions and type narrowing |
| `utility_types/` | **Utility Types** | Built-in type transformations (`Partial<T>`, `Readonly<T>`, `Pick<T, K>`) |
| `modules/` | **Modules** | Splitting code across files with ES module `export` and `import` |

## Prerequisites

- [Node.js](https://nodejs.org)
- [TypeScript](https://typescriptlang.org) (`npm install -g typescript`)

## How to Run an Example

1. Navigate to any topic folder:
   ```bash
   cd classes_oop
   ```
2. Compile the TypeScript file to JavaScript:
   ```bash
   tsc class.ts
   ```
3. Run the compiled JavaScript file:
   ```bash
   node class.js
   ```
