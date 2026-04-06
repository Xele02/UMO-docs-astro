import { addDatabaseData, addFbData } from "../database/helpers_server";
import { addLanguageData } from "../language/helpers_server";
import type { FbEntries } from "@data/json/database/schema";
import type { DatabaseEntriesAll } from "../database/helpers_client";
import type { MergeSpecs, PageDataEmpty, PageDataSpecInner, PageDataSpecTypes } from "./helpers_client";
import { type AddLanguageInput } from "@components/language/helpers_client";
import { deepMerge, deepMergeCopy } from "@components/helpers_client";

export class PageDataBuilderT<T extends PageDataEmpty> {
  public pageData:T;

  public constructor(pageData:T)
  {
    this.pageData = pageData;
  }
  private with<U>(u:U):PageDataBuilderT<T & U>{
    return new PageDataBuilderT<T & U>(deepMerge(this.pageData, u));
  }

  private async applySpec<T extends PageDataEmpty, U extends PageDataSpecInner>(builder: PageDataBuilderT<T>, spec:U):Promise<PageDataBuilderT<T & PageDataSpecTypes<U>>>
  {
    let current = builder;

    for (const [key, value] of Object.entries(spec) as [keyof PageDataSpecInner, any][]) {
      if(!value)
        continue
      switch (key) {
        case "database":
          current = await current.addDatabaseData(value);
          break;

        case "fb":
          current = await current.addFbData(value);
          break;

        case "language":
          current = await current.addLanguageData(value);
          break;

        case "flag":
          current = current.addFlag(value);
          break;

        default:
          throw new Error(`Unknown builder key: ${key}`);
      }
    }

    return current as PageDataBuilderT<T & PageDataSpecTypes<U>>;
  }

  /*private applySpecSlug<U extends PageDataSpecInner>(target:U):ResolvePageDataSlug<U>
  {
    const {slug, ...res} = target;
    let current = res;
    if(slug)
    {
      current = this.mergeSpec(res, ...slug.map(c => JSON.parse(JSON.stringify(slugSpec[c]))));
    }
    return {...current, language:current.language && normalizeAdd(current.language)} as ResolvePageDataSlug<U>;
  }*/

  private mergeSpec<U extends PageDataSpecInner, V extends PageDataSpecInner[]>(target:U, ...others:V):MergeSpecs<[U, ...V]>
  {
      if (!others.length) return target as MergeSpecs<[U, ...V]>;//return this.applySpecSlug(target) as MergeSpecs<[U, ...V]>;
      const other = others.shift();
      return this.mergeSpec(deepMergeCopy(target, other), ...others);
  }

  /*private async test()
  {
    const t = await this.addSpec({database:["valkyrie", "adventure"],slug:["costume"]} as const, {language:["common"]} as const)
    const b = t.build()
  }*/
  
  public async addSpec<U extends PageDataSpecInner, V extends PageDataSpecInner[]>(spec:U, ...specs:V)
  {
    return await this.applySpec(this, this.mergeSpec(spec, ...specs))
  }

  public async addDatabaseData<const TEntries extends readonly DatabaseEntriesAll[]>(database_list:TEntries)
  {
    return this.with({
      database:await addDatabaseData({database:{}, ...this.pageData}.database, database_list)
    });
  }

  public async addFbData<const TEntries extends readonly FbEntries[]>(fb_list:TEntries)
  {
    return this.with({
      fb:await addFbData({fb:{}, ...this.pageData}.fb, fb_list)
    });
  }

  public async addLanguageData<const TConf extends AddLanguageInput>(bank_list:TConf)
  {
    return this.with({
      language:await addLanguageData({language:{}, ...this.pageData}.language, bank_list)
    });
  }

  private addFlag<const T extends string>(flags:T[])
  {
    return this.with({
      flags:{
        ...{flags:{}, ...this.pageData}.flags,
        ...Object.fromEntries(flags.map(c => [c, true]))
      }
    })
  }

  /*public async addSlugData<const TEntries extends SlugTypes>(type:TEntries)
  {
    const newPage = await fillSlugPageData(this.pageData, type).then(b => b.build());
    return this.with(newPage);
  }*/

  public build()
  {
    return this.pageData;
  }
}

export class PageDataBuilder extends PageDataBuilderT<PageDataEmpty> {
  public constructor()
  {
    super({})
  }
}

