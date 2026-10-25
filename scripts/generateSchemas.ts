import fs from "fs";
import path from "path";

const DB_PATH = "./src/data/json/database";

function generateZod(schema: any, partial: boolean, isFb: boolean, tab:number, generatedClasses:{[k:string]:string}): string {
  const prefix = '  '.repeat(tab)
  switch (schema.type) {
    case "list":
    case "array":
      if(partial)
        return `z.array(${generateZod(isFb ? schema.items[0] : schema.innerType, partial, isFb, tab+1, generatedClasses)}.optional())`;
      else // original list
        return `z.array(${generateZod(isFb ? schema.items[0] : schema.innerType, partial, isFb, tab+1, generatedClasses)})`;
    case "object":
    {
      const className = schema.title;
      generatedClasses[className] = `z.object({
        ${Object.entries(schema.properties)
          .map(
            ([m, v]:[m: any, v:any]) =>
            {
                return `"${m}": ${generateZod(v, partial, isFb, tab + 1, generatedClasses)}${partial?".optional()":""}` // .optional()
            }
          )
          .join(",\n")}
      })`;
      return "_"+className+"FbSchema"+(partial?"Partial":"");
    }
    case "class":
    {
      const className = getClassName(schema);
      const prefix2 = '  '.repeat(1)
      generatedClasses[className] = `z.object({
${schema.members
          .map(
            (m: any) =>
            {
                return `${prefix2}/**
${prefix2}* ${m.member_name} - ${m.member_readableName || ""}
${prefix2}*
${prefix2}* ${m.member_desc?.replaceAll("\n",`\n${prefix2}*\n${prefix2}* `) || ""}
${prefix2}*/
${prefix2}"${m.member_cryptedName || m.member_name}": ${generateZod(m, partial, isFb, 2, generatedClasses)}${partial?".optional()":""}`
            }
          )
          .join(",\n")}
${prefix2}})`;
      return "_"+className+"DbSchema"+(partial?"Partial":"");
    }
    case "dict":
      return `z.preprocess((t:any) =>
${prefix} {
${prefix}   var res = new Map()
${prefix}   t.forEach((c:any) => {
${prefix}   res.set(c.key, c.value)
${prefix} })
${prefix}return res;
${prefix}}, z.map(${generateZod(schema.innerTypeKey, partial, isFb, tab+1, generatedClasses)}, ${generateZod(schema.innerTypeValue, partial, isFb, tab+1, generatedClasses)}))`;
    case "Int32":
    case "SByte":
    case "Int16":
    case "UInt16":
    case "Int64":
    case "Byte":
    case "Single":
    case "uint":
    case "int":
      return "z.coerce.number()";

    case "NMIGMCJHAIE_StoryPartType"://TODO redo than if enum
    case "ARDivaPatternId":
    case "ARDivaMotionId":
    case "Vector3":
    case "String":
    case "Type":
    case "Color":
    case "string":
      return "z.coerce.string()";

    case "Boolean":
      return "z.preprocess(c => c==\"True\", z.boolean())"
    case "bool":
      return "z.coerce.boolean()";

    default:
      throw new Error("Unknown type " + schema.type);
  }
}

/*function generateZodForFB(schema: any, type: number): string {
  switch (schema.type) {
    case "array":
      if(type == 1) // transform list to array
        return `z.preprocess((t:any) => Object.fromEntries(t.map((u:any, idx:number) => ([idx.toString(), u]))), z.object({}).catchall(${generateZodForFB(schema.items[0], type)}))`;
      else if(type == 2) // list is array
        return `z.object({}).catchall(${generateZodForFB(schema.items[0], type)})`;
      else if(type == 3)
        return `z.array(${generateZodForFB(schema.items[0], type)}.optional())`;
      else // original list
        return `z.array(${generateZodForFB(schema.items[0], type)})`;
    case "object":
      return `z.object({
        ${Object.entries(schema.properties)
          .map(
            ([m, v]:[m: any, v:any]) =>
            {
                return `"${m}": ${generateZodForFB(v, type)}${type==3?".optional()":""}` // .optional()
            }
          )
          .join(",\n")}
      })`;

    case "uint":
    case "int":
      return "z.coerce.number()";

    case "string":
      return "z.coerce.string()";

    case "bool":
      return "z.coerce.boolean()";

    default:
      throw new Error("Unknown type " + schema.type);
  }
}
*/
function getClassName(obj:any)
{
  if(obj.cryptedName != "")
      return obj.cryptedName;
  return obj.name;
}

function generateDbFile(dbName: string)
{
  const schema = JSON.parse(fs.readFileSync(`${DB_PATH}/${dbName}/${dbName}.struct.json`, "utf8"));
  generateFile(dbName, schema, false);
}

function generateFile(dbName: string, schema: any, isFb:boolean) {
  const SpeName = isFb ? "Fb" : "Db";

  const generatedClasses = {};
  generateZod(schema, false, isFb, 1, generatedClasses);
  const generatedClassesPartial = {};
  generateZod(schema, true, isFb, 1, generatedClassesPartial);
  const code = `
import { z } from "zod";

${Object.entries(generatedClasses).map(([k, v]) => {
  return `export const _${k}${SpeName}Schema = ${v};
export type ${k}${SpeName}Schema = z.infer<typeof _${k}${SpeName}Schema>;
`
}).join('')}

${Object.entries(generatedClassesPartial).map(([k, v]) => {
  return `export const _${k}${SpeName}SchemaPartial = ${v};
export type ${k}${SpeName}SchemaPartial = z.infer<typeof _${k}${SpeName}SchemaPartial>;
`
}).join('')}

export const ${dbName}${SpeName}Schema = _${isFb?schema.title:getClassName(schema)}${SpeName}Schema;
export const ${dbName}${SpeName}SchemaPartial = _${isFb?schema.title:getClassName(schema)}${SpeName}SchemaPartial;

export type ${capitalize(dbName)}${SpeName}Schema = z.infer<typeof ${dbName}${SpeName}Schema>;
export type ${capitalize(dbName)}${SpeName}SchemaPartial = z.infer<typeof ${dbName}${SpeName}SchemaPartial>;
`;

  fs.writeFileSync(
    path.join(`${DB_PATH}/${dbName}`, `${dbName}.${isFb ? "fb." : ""}schema.ts`),
    code.trim()
  );
}

function generateFileFb(dbName: string, schema: any) {
  generateFile(dbName, schema, true);
/*  const code = `
import { z } from "zod";

export const ${dbName}SchemaFb = ${generateZodForFB(schema, 0)};
export const ${dbName}SchemaFbPartial = ${generateZodForFB(schema, 3)};

export type ${capitalize(dbName)}FbSchema = z.infer<typeof ${dbName}SchemaFb>;
export type ${capitalize(dbName)}FbSchemaPartial = z.infer<typeof ${dbName}SchemaFbPartial>;
`;

  fs.writeFileSync(
    path.join(`${DB_PATH}/${dbName}`, `${dbName}.fb.schema.ts`),
    code.trim()
  );*/
}

function capitalize(s: string) {
  return s[0].toUpperCase() + s.slice(1);
}

function generateSchemaSummaryFile(dbList:string[], fbList:string[])
{
  var content = "";
  dbList.forEach(dbName => {
    content += `import { ${dbName}DbSchema, ${dbName}DbSchemaPartial, type ${capitalize(dbName)}DbSchema, type ${capitalize(dbName)}DbSchemaPartial } from "./${dbName}/${dbName}.schema.ts";\n`
  })
  fbList.forEach(dbName => {
    content += `import { ${dbName}FbSchema, ${dbName}FbSchemaPartial, type ${capitalize(dbName)}FbSchema, type ${capitalize(dbName)}FbSchemaPartial } from "./${dbName}/${dbName}.fb.schema.ts";\n`
  })
  content += `import { z } from "zod";\n`
  content += `export const schemaInfos:{database:{[key in DatabaseEntries]:{default:z.ZodTypeAny, partial:z.ZodTypeAny}}, fb:{[key in FbEntries]:{default:z.ZodTypeAny, partial:z.ZodTypeAny}}} = {
    database:{
    `;
  dbList.forEach(dbName => {
    content += `${dbName}:{
      default:${dbName}DbSchema,
      partial:${dbName}DbSchemaPartial,
    },\n`;
  });
  content += `
    },
    fb:{`;
  fbList.forEach(dbName => {
    content += `${dbName}:{
      default:${dbName}FbSchema,
      partial:${dbName}FbSchemaPartial,
    },\n`
  });
  content += `}}`;

  content += `
  export interface DatabaseData {`
  dbList.forEach(dbName => {
    content += `  ${dbName}:${capitalize(dbName)}DbSchema,\n`
  });
  content += `
  }
  export interface DatabaseDataPartial {`
  dbList.forEach(dbName => {
    content += `  ${dbName}?:${capitalize(dbName)}DbSchemaPartial,\n`
  });
  content += `
  }
  
  export interface FbData
  {`
  fbList.forEach(dbName => {
    content += `  ${dbName}:${capitalize(dbName)}FbSchema,\n`
  });
  content += `
  }

  export interface FbDataPartial
  {`
  fbList.forEach(dbName => {
    content += `  ${dbName}?:${capitalize(dbName)}FbSchemaPartial,\n`
  });
  content += `
  }

  export const databaseEntries = [${dbList.map(c => "\""+c+"\"").join(", ")}] as const;
  export type DatabaseEntries = typeof databaseEntries[number];
  export const fbEntries = [${fbList.map(c => "\""+c+"\"").join(", ")}] as const;
  export type FbEntries = typeof fbEntries[number];
  `;

  fs.writeFileSync(
    path.join(`${DB_PATH}`, `schema.ts`),
    content.trim()
  );
}

export function generateFiles()
{
  const dbList = ["scene", "diva", "costume", "valkyrie", "music", "sns", "system", "adventure", "event_story", "ar_event", "ar_marker",
    "event_score_a", "game", "emblem", "grow_item", "sp_item", "uc_item", "vc_item", "compo", "energy_item", "tips", "gacha_ticket", 
    "episode", "event_weekday", "drop", "medal", "event_item", "event_ticket", "epi_item", "event_gacha_ticket", "mv_ticket", "present_item",
    "event_raid_item"
  ];
  dbList.map(c => {
    generateDbFile(c);
  })
  
  const fbList = [
    {name:"diva", group:"OEMMCAHOCEL"},
    {name:"costume", group:"OGCAPIHPNLC"},
    {name:"version", group:"JHCHMCIFCND"},
    {name:"valkyrie", group:"LDLCKBMOFJC"},
    {name:"music", group:"JKFNAKIBOCI"},
    {name:"sns", group:"DEMFEEEPCCO"},
    {name:"system", group:"DHFKAKFHFOL"},
    {name:"adventure", group:"EADNHFHCKIA"},
    {name:"event_story", group:"HKILNANKLLB"},
    {name:"scene", group:"IGLOKFOAKDB"},
    {name:"energy_item", group:"AMMFBOPDMFI"},
    {name:"grow_item", group:"GAPIOFFIFKN"},
    {name:"tips", group:"BGECCLJCLID"},
    {name:"episode", group:"KFHCGBOADLE"},
    {name:"mv_ticket", group:"MHNDFPBJOGK"},
    {name:"present_item", group:"JPNGMOOGNIA"},
    {name:"event_raid_item", group:"AGKBCKADDKJ"},
  ]

  const fbSchema = JSON.parse(fs.readFileSync(`${DB_PATH}/schema.json`, "utf8"));
  fbList.map(d => {
    generateFileFb(d.name, fbSchema.items.find((c:{title:string}) => c.title == d.group));
  })

  generateSchemaSummaryFile(dbList, fbList.map(f => f.name));
}
