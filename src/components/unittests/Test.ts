
export interface HelperDef {
    helper:any, 
    reactElem:string, 
    astroElem:any
}

export interface HelperDefType {
    [key:string]:HelperDef
}

export class Test {
    public helpers:HelperDef[] = [];
    public pageData = {};
    public filteredPageData = {};
    isSSR:boolean = false;

    public constructor(helpers:HelperDef[])
    {
        this.helpers = helpers;
    }

    public async generateData()
    {
        this.pageData = {}
        for(var h in this.helpers)
        {
            this.pageData = await this.helpers[h].helper.getData(this.pageData, this.isSSR);
        }
        this.filteredPageData = this.pageData;//.filters?.parse(this.pageData);
    }

    public async getRenderData()
    {   await this.generateData();
        return Object.entries(this.helpers).map(
            ([, c]:[k:string, c:any]) => 
                ({
                    isSSr:this.isSSR,
                    props: {...c.helper.getProps(), pageData:this.isSSR ? this.pageData : this.filteredPageData},
                    helper:c.helper,
                    reactElem:c.reactElem,
                    astroElem:c.astroElem,
                })
        );
    }
}
