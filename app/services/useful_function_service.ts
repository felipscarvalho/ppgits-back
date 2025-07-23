
export class UsefulFunctionService {
  // Your code here
  static findDuplicated(arr: any[]): boolean {
  const seen = new Set();
  for (const elemento of arr) {
    const chave = typeof elemento === 'object' ? JSON.stringify(elemento) : elemento;

    if (seen.has(chave)) {
      return true; // Se já existe, retorna true imediatamente
    }

    seen.add(chave); // Se não existe, adiciona ao Set
  }

  return false; // Se não encontrar duplicados, retorna false
}

}
