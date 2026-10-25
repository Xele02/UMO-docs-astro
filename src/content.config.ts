import { defineCollection, z } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { autoSidebarLoader } from 'starlight-auto-sidebar/loader'
import { autoSidebarSchema } from 'starlight-auto-sidebar/schema'
import { file, glob, type Loader } from 'astro/loaders';
import { divaDbSchema } from './data/json/database/diva/diva.schema';
import { sceneDbSchema } from './data/json/database/scene/scene.schema';

import { search, type JSONArray } from '@metrichor/jmespath';
import { costumeDbSchema } from '@data/json/database/costume/costume.schema';
import { valkyrieDbSchema } from '@data/json/database/valkyrie/valkyrie.schema';
import { musicDbSchema } from '@data/json/database/music/music.schema';
import { snsDbSchema } from '@data/json/database/sns/sns.schema';
import { databaseContentEntries, databaseContentPath, gachaList } from '@components/database/helpers_client';
//import { data_link_type_schema, type DataLinkSchema, type DataType } from '@components/data_link/helpers_client';
//import { getFbData } from '@components/database/helpers_server';
//import type { DivaFbSchema } from '@data/json/database/diva/diva.fb.schema';
//import type { CostumeFbSchema } from '@data/json/database/costume/costume.fb.schema';
//import type { ValkyrieFbSchema } from '@data/json/database/valkyrie/valkyrie.fb.schema';

export function dbLoader(db_name: string, path:string):Loader
{
	return file("src/data/json/database/"+db_name+"/"+db_name+".data.json", 
	{ 
		parser: (text) => {
			const json = search(JSON.parse(text), path) as JSONArray;
			const json2 = json?.map((c:any, idx:number) => ({id:idx, ...c})) 
			return json2;
		}
	})
}

/*export const data_link_loader:Loader =
{
	name:'data_link_loader',
	load:async(context) => {
		const result:DataLinkSchema = {}
		const add_data = (type_src:DataType, id_src:number, type_dest:DataType, id_dest:number) => {
			// Add src link_to dst
			if(!(type_src in result)) result[type_src] = {};
			if(!(id_src in result[type_src]!)) result[type_src]![id_src]! = {link_to:{}, linked_by:{}};
			if(!(type_dest in result[type_src]![id_src]!.link_to)) result[type_src]![id_src]!.link_to[type_dest] = [];
			if(!result[type_src]![id_src]!.link_to[type_dest]!.includes(id_dest))
				result[type_src]![id_src]!.link_to[type_dest]!.push(id_dest)

			// Add dst linked_by src
			if(!(type_dest in result)) result[type_dest] = {};
			if(!(id_dest in result[type_dest]!)) result[type_dest]![id_dest]! = {link_to:{}, linked_by:{}};
			if(!(type_src in result[type_dest]![id_dest]!.linked_by)) result[type_dest]![id_dest]!.linked_by[type_src] = [];
			if(!result[type_dest]![id_dest]!.linked_by[type_src]!.includes(id_src))
				result[type_dest]![id_dest]!.linked_by[type_src]!.push(id_src)
		}

		const divaFb:DivaFbSchema = await getFbData("diva");
		divaFb.NCMGOKNHGNL.forEach(d => add_data("diva", d.BBPHAPFBFHK, "version", d.OFMGALJGDAO));
		const costumeFb:CostumeFbSchema = await getFbData("costume");
		costumeFb.AMNNIENGDHI.filter(d => d.CFLMCGOJJJD == 2).forEach(d => {
			add_data("costume", d.BBPHAPFBFHK, "version", d.OFMGALJGDAO);
			//add_data("costume", d.BBPHAPFBFHK, "diva", d.);
		})
		const valkyrieFb:ValkyrieFbSchema = await getFbData("valkyrie")
		valkyrieFb.HLBFAIIOKBI.filter(d => d.CFLMCGOJJJD == 2).forEach(d => {
			add_data("valkyrie", d.BBPHAPFBFHK, "version", d.OFMGALJGDAO);
		})
		//const advFb:AdventureFbSchema = await getFbData("adventure");

		Object.entries(result).map(([k, v]) => {
			context.store.set({
				id:k,
				data:v
			})
		})

	},
	schema:data_link_type_schema
}*/

export function autoSidebarLoader_(): Loader {
  return {
	name: 'starlight-auto-sidebar-loader',
	load: (context) => {
	  var tmp = glob({
		base: `src/content/docs`,
		pattern: `**/_meta.y?(a)ml`,
	  });
	  console.log(tmp)
	  var a = tmp.load(context).then(() => {
		console.log(context.store.entries());
	  });
	  return a;
	},
  }
}

export const collections = {
	docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
	autoSidebar: defineCollection({
		loader: autoSidebarLoader(),
		schema: autoSidebarSchema(),
	}),
	scenes_db: defineCollection({loader: dbLoader("scene", "CDENCMNHNGA[?PPEGAKEIEGM=='2']"), schema: sceneDbSchema.shape.CDENCMNHNGA.element} ),
	divas_db: defineCollection({loader: dbLoader("diva", "CDENCMNHNGA[?PPEGAKEIEGM=='2']"), schema: divaDbSchema.shape.CDENCMNHNGA.element}),
	costumes_db: defineCollection({loader: dbLoader("costume", "CDENCMNHNGA[?PPEGAKEIEGM=='2']"), schema: costumeDbSchema.shape.CDENCMNHNGA.element}),
	valkyries_db: defineCollection({loader: dbLoader("valkyrie", "CDENCMNHNGA[?PPEGAKEIEGM=='2']"), schema: valkyrieDbSchema.shape.CDENCMNHNGA.element}),
	music_db: defineCollection({loader: dbLoader("music", "EPMMNEFADAP[?JNCPEGJGHOG!='0']"), schema: musicDbSchema.shape.EPMMNEFADAP.element}),
	sns_chara_db:defineCollection({loader: dbLoader("sns", "KHCACDIKJLG[?PPEGAKEIEGM=='2']"), schema: snsDbSchema.shape.KHCACDIKJLG.element}),
	// ...Object.fromEntries(databaseContentEntries.map((c, idx) => (
	// 	[c, defineCollection({loader:glob({ pattern: "*.json", base: databaseContentPath[idx] }),schema:z.any()})]
	// ))),
	// ...Object.fromEntries(gachaList.map((c, _) => (
	// 	["gacha_"+c, defineCollection({loader:glob({pattern:"*.json", base:"src/data/json/gacha/"+c}), schema:z.any()})]
	// ))),
	// gacha_lots:defineCollection({loader:glob({pattern:"**/lot/*.json", base:"src/data/json/gacha/"}), schema:z.any()}),
	// gacha_stepup_lots:defineCollection({loader:glob({pattern:"**/stepuplot/*.json", base:"src/data/json/gacha/"}), schema:z.any()}),
	//data_link:defineCollection({loader:data_link_loader})
};
