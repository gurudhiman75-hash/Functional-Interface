export function quantityName(label: string) {
  return /^(?:students|workers|passengers|employees|members|voters|votes|books|bags of cement|cartons|applicants|boxes|patients|households|residents|units|items|accounts|internet users|boys|girls|children|seats|parcels|respondents)$/i.test(label)
    ? "number of " + label : label;
}
