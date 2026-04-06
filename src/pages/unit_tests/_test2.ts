type Banks_ = "a" | "b" | "c";
type Languages_ = "x" | "y" | "z";

type TranslatedTextTableRowProps_<T extends Banks_, T2 extends Languages_> = {
  readonly bank: T;
  readonly other: number;
  readonly language: T2;
};

// --- Build 'another' from data
type AnotherFromData_<T extends readonly TranslatedTextTableRowProps_<Banks_, Languages_>[]> = {
  language:{
    [N in T[number]["bank"] & Banks_]: {
      [K in Extract<T[number], { bank: N }>["language"]]: number
    };
  }
};

// --- Each element with its corresponding 'another'
// type InnerWithAnotherPerItem<
//   T extends TranslatedTextTableRowProps<Names, Names2>,
//   A extends AnotherFromData<any>
// > = { readonly pageData: { [K in T["language"]]: A[T["bank"]][K] } };
type InnerWithAnotherPerItem_<
  T extends TranslatedTextTableRowProps_<Banks_, Languages_>,
  A extends AnotherFromData_<any>
> = T & {
  readonly pageData: {
    language:{
      [K in T["bank"]]: Pick<A["language"][K], T["language"]>;
    }
  };
};

// --- Container type
type TranslatedTextTableCompProps_<T extends readonly TranslatedTextTableRowProps_<Banks_, Languages_>[]> = {
  readonly data: T;
  readonly pageData: AnotherFromData_<T>;
};

// --- Function
function injectAnother<
  T extends readonly TranslatedTextTableRowProps_<Banks_, Languages_>[]
>(
  props: TranslatedTextTableCompProps_<T>
): {
  data: {
    [K in keyof T]: InnerWithAnotherPerItem_<
      T[K],
      TranslatedTextTableCompProps_<T>["pageData"]
    >;
  };
} {
  return {
    data: props.data.map(item => ({
      bank: item.bank,
      other: item.other,
      language: item.language,
      pageData: props.pageData
    })) as any
  };
}
const _data = [
  { bank: "a", other: 1, language: "x" },
  { bank: "a", other: 1, language: "z" },
  { bank: "c", other: 2, language: "y" }
] as const;

const an = {
  language:{
    a: { x: 1, z: 3 },
    c: { y: 2 }
  }
} satisfies AnotherFromData_<typeof _data>;

const result = injectAnother({ data: _data, pageData: an });
type tt = AnotherFromData_<typeof _data>;