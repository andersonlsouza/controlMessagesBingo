export function sortPersonsByTotalShifts(result) {
  // 1. Converter o objeto em um array de objetos
  // Cada elemento do array será { name: 'NomeDaPessoa', data: { ...dadosDaPessoa..., total: X } }
  const personsArray = Object.keys(result).map(personName => {
    return {
      name: personName,
      data: result[personName]
    };
  });

  // 2. Ordenar o array com base na propriedade 'total'
  // Ordem decrescente (do maior para o menor total de mensagens)
  personsArray.sort((a, b) => b.data.total - a.data.total);

  // Se você quiser que o resultado seja um OBJETO novamente,
  // mantendo a ordem das chaves (a partir do ES2015, objetos mantêm a ordem de inserção das chaves).
  const sortedObject = {};
  personsArray.forEach(person => {
    sortedObject[person.name] = person.data;
  });

  return sortedObject;
}