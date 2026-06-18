Ext.define("iPlusERP.store.MA.WMA620.WMA624_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA624",
  stores: {
    store_01: {
      autoLoad: false,
      fields: [
        { name: "CUR_QTY", type: "float" },
        { name: "OUTPUT_QTY", type: "float" },
        { name: "INPUT_QTY", type: "float" },
        { name: "REF_QTY", type: "float" },
        { name: "PRO_QTY", type: "float" },
        { name: "NOW_QTY", type: "float" },
        { name: "SELECT", type: "bool" },
        { name: "EXPIRE_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "MANUFACTURE_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
      ],
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/MA/WMA620/jvWMA624_01_IUD",
          update: Ext.manifest.api_url + "/com/MA/WMA620/jvWMA624_01_IUD",
          destroy: Ext.manifest.api_url + "/com/MA/WMA620/jvWMA624_01_IUD",
          read: Ext.manifest.api_url + "/com/MA/WMA620/jvWMA624_01_LIST",
        },
        reader: {
          type: "json",
          rootProperty: "data",
        },
        writer: {
          type: "json",
          //그리드 row의 모든값 전송
          writeAllFields: true,
          //필수속성값
          encode: true,
          //server (request param id)
          rootProperty: "data",
        },
        //DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
        listeners: {
          exception: function (proxy, response, operation) {
            var obj = Ext.JSON.decode(response.responseText);
            Ext.MessageBox.show({
              title: "에러",
              msg: obj.message,
              icon: Ext.MessageBox.ERROR,
              buttons: Ext.Msg.OK,
            });
          },
        },
      },
    },
    storeCombo_Plant: {
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        extraParams: {
          CODE_ID1: "131",
        },
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },
    cboStore_FakeRegType: {
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        extraParams: {
          CODE_ID1: "126",
        },
        reader: {
          type: "json",
          rootProperty: "data",
        },
        writer: {
          type: "json",
          writeAllFields: true,
          encode: true,
          rootProperty: "data",
        },
      },
    },
    cboStore_MaterialFlag: {
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_01_COMBO",
        reader: {
          type: "json",
          rootProperty: "data",
        },
        writer: {
          type: "json",
          writeAllFields: true,
          encode: true,
          rootProperty: "data",
        },
      },
    },
    cboStore_Warehouse: {
      //참고사항
      // {CODE_ID: '1', CODE_NAME: '제품창고'},
      // {CODE_ID: '2', CODE_NAME: '생산현장창고'},
      // {CODE_ID: '3', CODE_NAME: '자재창고'},
      // {CODE_ID: '4', CODE_NAME: '외부창고'},
      // {CODE_ID: '5', CODE_NAME: '사급창고'},
      // {CODE_ID: '6', CODE_NAME: 'C/S창고'}
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO100/jvWCO103_01_LIST",
        extraParams: {
          TYPE_FLAG: "1,2,3", // 전달할 첫 번째 파라미터
        },
        reader: {
          type: "json",
          rootProperty: "data",
        },
        writer: {
          type: "json",
          writeAllFields: true,
          encode: true,
          rootProperty: "data",
        },
      },
    },
    cboStore_MaterialFlag: {
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_01_COMBO",
        reader: {
          type: "json",
          rootProperty: "data",
        },
        writer: {
          type: "json",
          writeAllFields: true,
          encode: true,
          rootProperty: "data",
        },
      },
    },
    cboStore_ZeroFlag: {
      data: [
        { CODE_ID: "0", CODE_NAME: "재고수량 0 포함" },
        { CODE_ID: "1", CODE_NAME: "재고수량 0 제외" },
      ],
    },
  },
});
