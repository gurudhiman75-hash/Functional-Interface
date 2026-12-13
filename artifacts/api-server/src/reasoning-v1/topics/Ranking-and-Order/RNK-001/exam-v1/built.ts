// RNK-001 exam layer v1: the shape every writer returns.

/**
 * A question rebuilt by the exam layer. `options` keep the frozen option order;
 * `optionKeys[i]` is the language-free meaning of option i, and `key` is the answer
 * the layer worked out itself. The layer is used only when `key` equals the key of
 * the frozen correct option.
 */
export interface Built {
  readonly stem: string;
  readonly options: readonly string[];
  readonly optionKeys: readonly string[];
  readonly key: string;
  readonly steps: readonly string[];
}
