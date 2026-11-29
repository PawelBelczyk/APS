import { extname } from "node:path";

// Node 22 strips erasable TypeScript syntax natively. This hook only resolves
// the extensionless relative imports used by the application's TypeScript files.
export async function resolve(specifier, context, nextResolve) {
  try {
    return await nextResolve(specifier, context);
  } catch (error) {
    if (specifier.startsWith(".") && !extname(specifier)) {
      return nextResolve(specifier + ".ts", context);
    }
    throw error;
  }
}
