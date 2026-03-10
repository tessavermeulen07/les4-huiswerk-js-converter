# Les 4: JavaScript naar TypeScript Converter

## Wat is dit project?

Dit is een huiswerk project voor Les 4 van de AI Developer Curriculum. Je krijgt een werkend JavaScript project dat je stap voor stap moet omzetten naar TypeScript.

Het project bevat vier modules:
- **users.ts** - Gebruikersbeheer
- **products.ts** - Productbeheer
- **orders.ts** - Orderbeheer
- **utils.ts** - Hulpfuncties

Elk bestand bevat functies zonder type-annotaties. Jouw taak is deze functies om te zetten naar volledig getypeerde TypeScript code.

## Installatie

1. Clone of download dit project
2. Installeer de dependencies:
```bash
npm install
```

## Hoe TypeScript te gebruiken

TypeScript is een superset van JavaScript die types toevoegt. Hier zijn de stappen om dit project om te zetten:

### Stap 1: Bestand hernoemen
Hernoem het JavaScript bestand naar TypeScript:
```bash
# Bijvoorbeeld:
mv src/users.ts src/users.ts
```

### Stap 2: Type-annotaties toevoegen

In JavaScript:
```javascript
function createUser(name, email, age) {
  return { id, name, email, age, isActive: true, createdAt: new Date() };
}
```

In TypeScript:
```typescript
function createUser(name: string, email: string, age: number): User {
  return { id, name, email, age, isActive: true, createdAt: new Date() };
}

interface User {
  id: string;
  name: string;
  email: string;
  age: number;
  isActive: boolean;
  createdAt: Date;
}
```

### Type hints uit tests

De test bestanden zijn al in TypeScript geschreven! Ze laten je zien welke types je nodig hebt:

- `__tests__/users.test.ts` - toont de `User` interface
- `__tests__/products.test.ts` - toont de `Product` interface
- `__tests__/orders.test.ts` - toont de `Order` interface
- `__tests__/utils.test.ts` - toont verwachte functieparameters

### Stap 3: Verificatie

Controleer je TypeScript syntax zonder uit te voeren:
```bash
npm run check
```

Als er fouten zijn, zul je die te zien krijgen. Los ze op totdat geen fouten meer verschijnen.

### Stap 4: Tests uitvoeren

Draai de tests om te controleren of je code correct werkt:
```bash
npm test
```

Alle tests moeten slagen!

## Stappenplan voor studenten

1. **Start met `src/users.ts`**
   - Hernoem naar `users.ts`
   - Definieer de `User` interface (zie `__tests__/users.test.ts`)
   - Voeg type-annotaties toe aan functies
   - Run: `npm run check`
   - Run: `npm test -- users`

2. **Volg met `src/products.ts`**
   - Hernoem naar `products.ts`
   - Definieer de `Product` interface
   - Voeg type-annotaties toe
   - Zorg dat `CATEGORIES` een array van strings is

3. **Ga door met `src/orders.ts`**
   - Hernoem naar `orders.ts`
   - Definieer de `Order` interface
   - Voeg type-annotaties toe

4. **Eindig met `src/utils.ts`**
   - Hernoem naar `utils.ts`
   - Voeg type-annotaties toe aan alle functies

5. **Finale check**
   - Run: `npm run check` - geen fouten
   - Run: `npm test` - alle tests slagen

## Tips voor types

### Union types
```typescript
// Een waarde kan multiple types hebben
function setValue(value: string | number): void {
  // ...
}
```

### Array types
```typescript
function filterItems(items: Product[]): Product[] {
  // items is een array van Products
  return items.filter(item => item.inStock);
}
```

### Optional properties
```typescript
interface Product {
  id: string;
  description?: string; // Dit veld is optioneel
  rating: number | null; // Dit kan een getal of null zijn
}
```

### Generics (gevorderd)
```typescript
function groupBy<T>(items: T[], key: keyof T): Record<string, T[]> {
  // ...
}
```

## Normale npm commando's

```bash
# Type-check zonder uit te voeren
npm run check

# Tests uitvoeren (allemaal)
npm test

# Tests in watch mode (geeft direct feedback)
npm run test:watch

# TypeScript compileren naar JavaScript
npm run build
```

## Problemen oplossen

**"Cannot find module 'src/users'"**
- Zorg dat je het bestand hebt hernoemd van `.js` naar `.ts`

**"Property 'xyz' does not exist on type 'User'"**
- Controleer de interface in de test files en voeg het property toe

**"Expected type 'string' but got 'number'"**
- Controleer de parameter types in je functies

**"Module has no exported member 'createUser'"**
- Zorg dat je `export` gebruikt in TypeScript (zie voorbeeld beneden)

### Exporting in TypeScript

Zorg dat functies geëxporteerd worden:
```typescript
// TypeScript style
export function createUser(...): User {
  // ...
}

export interface User {
  // ...
}

// Of gebruik module.exports (CommonJS stil)
module.exports = { createUser, findUserByEmail, ... };
```

## Oefeningen na conversie

Eenmaal alles is geconverteerd, probeer:

1. Voeg een `User` interface property `updatedAt?: Date` toe
2. Update `updateUser` om `updatedAt` in te stellen
3. Zorg dat tests nog steeds slagen

4. Maak een `Order` status type: `type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled"`
5. Gebruik dit type in plaats van `string`

6. Voeg een `getPendingOrders` functie toe en schrijf tests ervoor

## Vragen?

- Controleer de TypeScript documentatie: https://www.typescriptlang.org/docs/
- Bekijk de test bestanden voor type voorbeelden
- Ask your instructor!

Veel succes!
