Ext.define("iPlusERP.store.common.window.AddWareHouse", {
    extend: "Ext.app.ViewModel",
    alias: "viewmodel.AddWareHouse",

    stores: {
        gridStoreMain: {
            fields: [
                { name: "NOT_USE_FLAG", type: "bool" },
                { name: "NOW_QTY_FLAG", type: "bool" },
                { name: "TYPE_FLAG", type: "string" },
                { name: "TYPE_FLAG_NAME", type: "string" },
                { name: "WAREHOUSE_NAME", type: "string" },
                { name: "WAREHOUSE_CODE", type: "string" },
                {
                    name: "TYPE_FLAG_SORT",
                    type: "int",
                    convert: function (val, record) {
                        var order = ["1", "3", "2", "4"];
                        var flag = String(record.get("TYPE_FLAG") || "");
                        var idx = order.indexOf(flag);
                        return idx < 0 ? 999 : idx;
                    },
                    depends: ["TYPE_FLAG", "WAREHOUSE_CODE"],
                },
            ],
            groupField: ["TYPE_FLAG_NAME"],
            grouper: {
                property: "TYPE_FLAG_NAME",
                sortProperty: "TYPE_FLAG_SORT",
                direction: "ASC",
            },
            sorters: [
                //sorters는 그룹 정렬 후 창고 코드 정렬
                {
                    property: "TYPE_FLAG_SORT",
                    direction: "ASC",
                },
                {
                    property: "WAREHOUSE_CODE",
                    direction: "ASC",
                },
            ],
            autoLoad: false,
            proxy: {
                type: "ajax",
                url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetWareHouse",
                reader: {
                    type: "json",
                    rootProperty: "data",
                },
            },
        },
    },
});
