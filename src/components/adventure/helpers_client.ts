import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

interface LabelDataCommand
{
    name:string, 
    desc?:string,
    params?:{name:string, desc:string}[]
}

interface LabelData {
    [key:string]:LabelDataCommand
}

export const labels:LabelData = {
    "0" : {name:"Nop", desc:"Do nothing"},
    "1" : {name:"CharaLoad", desc:"Load the character data from <code>{\"ad/ch/{charaId:D4}_{poseId:D3}.xab\"}</code>, asset <code>CharaData</code> of type <code>AdvCharacterData</code></>", params:[
            {name:"charaId", desc:"The character id" },
            {name:"poseId", desc:"The pose id" }]}, 
    "2" : {name:"BgLoad", desc:"Load the background from <code>{\"ad/bg/{bgId:D4}.xab\"}</code>, asset <code>{\"{bgId:D4}\"}</code></>", params:[{name:"bgId", desc:"The bg id"}]}, 
    "3" : {name:"BgmLoad", desc:"Not used"}, 
    "4" : {name:"SeLoad", desc:"Not used"}, 
    "5" : {name:"VoiceLoad", desc:"Load the cue sheet named <code>{\"cs_adv_{cueSheetAdvId:D6}\"}</code> in the voice adventure player</>", params:[{name:"cueSheetAdvId", desc:"The cue sheet id"}]}, 
    "6" : {name:"SendLog", desc:"Send a log for the tutorial step", params:[{name:"logIdx", desc:"The tutorial step. Will be matched in the tutorial step log [19, 28, 29, 30, 35]"}]}, 
    "7" : {name:"VoiceDownLoad", desc:"Download the cue sheet <code>{\"cs_adv_{cueSheetAdvId:D6}\"}</code></>", params:[{name:"cueSheetAdvIds", desc:"Cue sheet ids separated by ','"}]}, 
    "8" : {name:"AssetDownLoad", desc:"Download the assets", params:[{name:"assetsList", desc:"List of asset, separated by a ','"}]}, 
    "9" : {name:"CharaAuraLoad", desc:"Like CharaLoad, with aura asset loaded from <code>{\"ad/chb/{charaId:D4}_{poseId:D3}.xab\"}</code>, asset <code>blur</code></>", params:[
        {name:"charaId", desc:"The character id" },
        {name:"poseId", desc:"The pose id" }
    ]}, 
    "10" : {name:"Chara", desc:"Display the character at the given position with the wanted pose and face. If charaId is the speaker, apply the current speaker effect", params:[
        {name:"charaId", desc:"The character id" },
        {name:"position", desc:"The position. Center(0)/Left(1)/Right(2)" },
        {name:"poseId", desc:"The pose id" },
        {name:"faceId", desc:"The faceId id" }]},
    "11" : {name:"CharaOff", desc:"Hide the character.", params:[{name:"charaId", desc:"The character id"}]}, 
    "12" : {name:"CharaDelete", desc:"Unload the character.", params:[{name:"charaId", desc:"The character id"}]}, 
    "13" : {name:"CharaAura", desc:"Display the character like Chara, with the aura.", params:[
        {name:"charaId", desc:"The character id" },
        {name:"position", desc:"The position. Center(0)/Left(1)/Right(2)" },
        {name:"poseId", desc:"The pose id" },
        {name:"faceId", desc:"The faceId id" },
        {name:"colorId", desc:"Aura color id, from sns color setup" }]},
    "20" : {name:"Bg", desc:"Set the background", params:[{name:"bgId", desc:"The background id"}]}, 
    "21" : {name:"BgOff", desc:"Hide the current background"}, 
    "23" : {name:"Window", desc:"Display the subtitle text window"}, 
    "24" : {name:"WindowOff", desc:"Hide th subtitle text window"}, 
    "25" : {name:"FadeIn", desc:"Fade in", params:[{name:"timeMs", desc:"Time in millisec."}]}, 
    "26" : {name:"FadeOut", desc:"Fade out", params:[{name:"timeMs", desc:"Time in millisec."}]}, 
    "27" : {name:"ChangeCurrentWindow", desc:"Change the subtitle window type", params:[{name:"windowIdx", desc:"Index of the window in the available type"}]}, 
    "30" : {name:"Face", desc:"Change the face of a character", params:[{name:"charaId", desc:"The character id"}, {name:"faceId", desc:"The face id"}]}, 
    "40" : {name:"Bgm", desc:"Change the music", params:[{name:"musicIdx", desc:"Music index. Will use MENU_BGM_ID_BASE(1000) + index"}]}, 
    "41" : {name:"StopBgm", desc:"Stop the music"}, 
    "42" : {name:"Se", desc:"Play the specified sound on the adventure special effect player.", params:[{name:"cueIdx", desc:"Cue index in the currently loaded cue sheet."}]}, 
    "43" : {name:"StopSe", desc:"Stop the sound played by the adventure special effect player"}, 
    "44" : {name:"Voice", desc:"Play the character voice on the voice adventure player. Will use the cue <code>{\"char_{charaId:D3}_{voiceId:D3}\"}</code></>", params:[{name:"charaId", desc:"the character id"}, {name:"voiceId", desc:"The voice id"}]}, 
    "45" : {name:"FadeOutBgm", desc:"Fade out the music", params:[{name:"timeMs", desc:"Fade out time in milliseconds"}]}, 
    "46" : {name:"WaitFadeBgm", desc:"Wait for the music fade to end"}, 
    "47" : {name:"SyncVoice", desc:"Play a voice and play the mouth animation during the sound duration.", params:[{name:"charaId", desc:"The character id"}, {name:"voiceId", desc:"Cue id to play in the voice sound player"}]}, 
    "50" : {name:"FlashEf", desc:"Play a flash effect on the caracter and play the sound cue 1 on the adventure sound effect player", params:[{name:"charaId", desc:"The character id"}]}, 
    "51" : {name:"ImEf", desc:"Play a image(?) effect on the caracter and play the sound cue 2 on the adventure sound effect player", params:[{name:"charaId", desc:"The character id"}]}, 
    "52" : {name:"QaEf", desc:"Play a question(?) effect on the caracter and play the sound cue 4 on the adventure sound effect player", params:[{name:"charaId", desc:"The character id"}]},
    "53" : {name:"HappyEf", desc:"Play a happy effect on the caracter and play the sound cue 0 on the adventure sound effect player", params:[{name:"charaId", desc:"The character id"}]},  
    "54" : {name:"LoveEf", desc:"Play a love effect on the caracter and play the sound cue 3 on the adventure sound effect player", params:[{name:"charaId", desc:"The character id"}]}, 
    "60" : {name:"Info", desc:"Display a SNS notification", params:[{name:"snsId", desc:"The sns id to display"}]}, 
    "61" : {name:"Name", desc:"Display the popup to enter the player name and wait the end."}, 
    "62" : {name:"Valkyrie", desc:"Display the unlock valkyrie sequence.", params:[{name:"valkyrieId", desc:"The valkyrie id"}]}, 
    "63" : {name:"SnsShow", desc:"Open the SNS menu and display a sns message.", params:[{name:"snsId", desc:"The sns id to show"}]}, 
    "70" : {name:"EndScenario"}, 
    "71" : {name:"EndTutorial", desc:"End the tutorial sequence."}, 
    "72" : {name:"LiveSrart", desc:"Setup the adventure result & setup to launch the next live.", params:[{name:"freeMusicId", desc:"The free music id to launch"}, {name:"advId", desc:"The next adventure to start"}]}, 
    "73" : {name:"DivaSelect", desc:"Go to the diva select screen"}, 
    "74" : {name:"NextAdv", desc:"Go to the next adventure", params:[{name:"advId", desc:"The adventure id"}]}, 
    "75" : {name:"TutoReturnPoint", desc:"Save the tutorial checkpoint", params:[{name:"recoveryId", desc:"The id of the recovery point"}]}, 
    "76" : {name:"Wait", desc:"Wait for some time", params:[{name:"timeMs", desc:"Time in milliseconds"}]}, 
    "77" : {name:"Skip", desc:"Enable/Disable the skip button", params:[{name:"isOn", desc:"1 to enable, 0 to disable"}]}, 
    "78" : {name:"SnsNotificationTutorial", desc:"Enable the tutorial SNS"}, 
    "90" : {name:"LoadAnime", desc:"Load an animation from <code>{\"ad/am/{animId:D6}.xab\"}</code>, asset <code>{\"{animId:D6}\"}</code> of type <code>LayoutUGUIRuntime</code></>", params:[{name:"animId", desc:"The animation id"}]}, 
    "91" : {name:"PlayAnime", desc:"Play an animation", params:[
        {name:"animId", desc:"The animation id"}, 
        {name:"playMode", desc:"0 for single, 1 for loop"}, 
        {name:"startLabel", desc:"Start label of the animation"}, 
        {name:"endLabel", desc:"(Optional) End label of the animation"}]}, 
    "92" : {name:"WaitAnime", desc:"Wait for the animation to end", params:[{name:"animId", desc:"The animation id"}]}, 
    "93" : {name:"DeleteAnime", desc:"Unload an animation", params:[{name:"animId", desc:"The animation id"}]}, 
    "94" : {name:"DispAnime", desc:"Display an animation", params:[{name:"animId", desc:"The animation id"}, {name:"isVisible", desc:"1 : visible, 0 : not visible"}]}, 
    "95" : {name:"SetPlateMaterial", desc:"Change the material of a plate in an animation", params:[
        {name:"animId", desc:"The animation id"},
        {name:"layerName", desc:"The RawImage to find"},
        {name:"sceneCardId", desc:"The plate id"},
        {name:"sceneRarity", desc:"The plate rarity"}]}, 
    "100" : {name:"LoadPrologue", desc:"Load the prologue animation from <code>ly/083.xab</code>. Load the music from <code>snd/bgm/cs_bgm_tutorial.acb</code></>"}, 
    "101" : {name:"StartPrologue", desc:"Start the prologue animation"}, 
    "102" : {name:"WaitPrologue", desc:"Wait for the prologue animation to end"}, 
    "103" : {name:"ReleasePrologue", desc:"Unload the prologue animation."}, 
    "104" : {name:"LoadTutorialResource", desc:"Load the tutorial resources : <code>to.xab</code>, <code>ly/080.xab</code></>"}, 
    "105" : {name:"ReleaseTutorialResource", desc:"Unload the tutorial resources"}, 
};

export const pageDataGetAdventureFileIdSpec = new PageDataSpecBuilder()
    .addDatabaseDeepPick("adventure", "CDENCMNHNGA[].BPNKGDGBBFG")
    .addDatabaseDeepPick("adventure", "CDENCMNHNGA[].KKPPFAHFOJI")
    .addFlag("GetAdventureFileId")
type PageDataGetAdventureFileId = PageDataSpecBuilderInfer<typeof pageDataGetAdventureFileIdSpec>

export function getAdventureFileId(id:number, pageData:PageDataGetAdventureFileId)
{
    return pageData.database.adventure.CDENCMNHNGA.find(c => c.BPNKGDGBBFG == id)?.KKPPFAHFOJI || 0;
}
