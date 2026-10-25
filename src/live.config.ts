import { databaseContentEntries, databaseContentPath, gachaList } from "@components/database/helpers_client";
import type { LiveDataCollection } from "astro";
import type { LiveLoader } from "astro/loaders";
import { z } from "astro/zod";
import { defineLiveCollection } from "astro:content";
import { string } from "astro:schema";
import { readFile } from "node:fs/promises";
import { glob } from "node:fs/promises"
import { parse } from "node:path";

interface Res extends Record<string, any>
{
    json_data:any
}
interface Filter {}
interface FileFilter {
    id:string
}

function jsonloader(config:{db_path:string, pattern:string}):LiveLoader<Res, FileFilter, never>
{
    return {
        name:'database-json-loader',
        loadCollection:async() => {
            //console.log("load collection "+config.db_path);
            const Res:LiveDataCollection<Res> = {
                entries:[]
            }
            for await (const entry of glob(config.db_path + "/*.json"))
            {
                Res.entries.push({
                    id:parse(entry).name,
                    data:
                    {
                        json_data:JSON.parse(await readFile(entry, {encoding: 'utf8'}))
                    }
                });
            }
            //glob({ pattern: "*.json", base: databaseContentPath[idx] })
            return Res;
        },
        loadEntry:async({filter}) => {
            //console.log("load entry "+config.db_path+" "+filter.id);
            return {
                id:filter.id,
                data:{json_data:JSON.parse(await readFile(config.db_path + "/" + filter.id + ".json", {encoding: 'utf8'}))}
            }
        }
    };
}

export const collections = {
    ...Object.fromEntries(databaseContentEntries.map((c, idx) => (
		[c, defineLiveCollection({loader:jsonloader({db_path:databaseContentPath[idx], pattern:"*.json"})})]
	))),
    ...Object.fromEntries(gachaList.map((c, _) => (
        ["gacha_"+c, defineLiveCollection({loader:jsonloader({db_path:"src/data/json/gacha/"+c, pattern:"*.json"})})]
    ))),
    gacha_lots:defineLiveCollection({loader:jsonloader({pattern:"**/lot/*.json", db_path:"src/data/json/gacha/"}), schema:z.any()}),
	gacha_stepup_lots:defineLiveCollection({loader:jsonloader({pattern:"**/stepuplot/*.json", db_path:"src/data/json/gacha/"}), schema:z.any()}),
    single_song_effect:defineLiveCollection({loader:jsonloader({pattern:"**/song_effect/+([0-9]).data.json", db_path:"src/data/json/song_effect"}), schema:z.any()}),
    multiple_song_effect:defineLiveCollection({loader:jsonloader({pattern:"**/song_effect/+([0-9])_+([0-9]).data.json", db_path:"src/data/json/song_effect"}), schema:z.any()}),
}
