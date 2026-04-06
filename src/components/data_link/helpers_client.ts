import { slugTypes } from "@components/route_helpers_client";
import { z } from "astro/zod";

export const dataType = [...slugTypes] as const;
export type DataType = typeof dataType[number];

const objectFromEnum = <T extends readonly string[], V>(
  keys: T,
  value: () => z.ZodType<V>
) => {
  return z.object(
    Object.fromEntries(
      keys.map(k => [k, value()])
    ) as Record<T[number], z.ZodType<V>>
  );
};

export const innerTypeSchema = objectFromEnum(
  dataType,
  () => z.array(z.number()).optional()
).strict();

export const data_link_type_schema_inner = z.object({
      link_to: innerTypeSchema,
      linked_by: innerTypeSchema,
    });

export const data_link_type_schema = z.object({}).catchall(data_link_type_schema_inner);

export type DataLinkTypeSchema = z.infer<typeof data_link_type_schema>;

export const data_link_schema = objectFromEnum(
  dataType,
  () => data_link_type_schema.optional()
).strict();

export type DataLinkSchema = z.infer<typeof data_link_schema>;

/*const _:DataLinkSchema={
    diva:{
        0:{
            linked_by:{},
            link_to:{valkyrie:[]}
        }
    }
}*/
