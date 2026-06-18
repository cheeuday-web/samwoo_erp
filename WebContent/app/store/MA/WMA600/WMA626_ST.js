/***************************************************************************
 * 프로그램명 : 구매관리 > 재고관리 > 재품입고현황
 * 파  일  명 : 
 * 작  성  자 : 
 * 작  성  일 : 2019.04.25
 * 수정이력 
 *    1. 2019.04.25
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 수주현황 store
 ***************************************************************************/
Ext.define("iPlusERP.store.MA.WMA600.WMA626_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA626",
  stores: {
    storeCombo_01: {
      // 사업장 콤보
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/SA/WSA400/jvWSA401_01_COMBO",
        },
        reader: {
          type: "json",
          rootProperty: "data",
          totalProperty: "totalCount",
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
    store_01: {
      fields: [
        { name: "STANDARD_PRICE", type: "float" },
        { name: "IWOLQTY", type: "float" },
        { name: "IWOL_AMT", type: "float" },
        { name: "CUR_IN_QTY", type: "float" },
        { name: "CUR_IN_AMT", type: "float" },
        { name: "CUR_OUT_QTY", type: "float" },
        { name: "CUR_OUT_AMT", type: "float" },
        { name: "NOW_QTY", type: "float" },
        { name: "NOW_AMT", type: "float" },
        { name: "SAFE_INVOICE", type: "float" },
      ],
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA620/jvWMA626_01_LIST",
        },
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },

    storeCombo_Plant: {
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        extraParams: {
          CODE_ID1: "132",
        },
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },

    // 선택사항 => 수주구분 cbo
    cboStoreOrderGbn: {
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/SA/WSA300/jvWSA312_01_COMBO_LIST",
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },
    panelStore_WareHouse: {
      autoLoad: false,
      proxy: {
        type: "ajax",
        //				url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO103_01_LIST',
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetWareHouse",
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
  },
});
