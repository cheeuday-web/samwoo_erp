/***************************************************************************
 * 프로그램명 : 구매자재>발주관리>월별 발주집계
 * 파  일  명 : WMA235_ST.js
 * 작  성  자 : 안재홍
 * 작  성  일 : 2019.12.16
 * 수정이력
 *    1. 2019.12.16
 *       - 수정자   : 안재홍
 *       - 수정내역 :
 * 설      명 : 월별 발주집계 화면 store
 ***************************************************************************/
Ext.define("iPlusERP.store.MA.WMA230.WMA235_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA235_ST",

  stores: {
    gridStore_01: {
      fields: [
        {
          name: "TOTAL_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "TOTAL_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "Q1_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "Q1_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "Q2_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "Q2_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "Q3_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "Q3_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "Q4_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "Q4_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH1_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH1_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH2_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH2_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH3_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH3_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH4_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH4_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH5_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH5_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH6_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH6_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH7_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH7_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH8_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH8_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH9_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH9_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH10_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH10_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH11_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH11_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH12_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH12_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
      ],
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA230/jvWMA235_01_LIST",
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
    gridStore_02: {
      fields: [
        {
          name: "TOTAL_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "TOTAL_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "Q1_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "Q1_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "Q2_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "Q2_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "Q3_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "Q3_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "Q4_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "Q4_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH1_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH1_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH2_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH2_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH3_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH3_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH4_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH4_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH5_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH5_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH6_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH6_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH7_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH7_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH8_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH8_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH9_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH9_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH10_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH10_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH11_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH11_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH12_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH12_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
      ],
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA230/jvWMA235_02_LIST",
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
    gridStore_03: {
      fields: [
        {
          name: "TOTAL_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "TOTAL_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "Q1_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "Q1_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "Q2_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "Q2_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "Q3_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "Q3_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "Q4_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "Q4_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH1_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH1_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH2_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH2_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH3_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH3_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH4_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH4_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH5_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH5_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH6_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH6_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH7_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH7_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH8_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH8_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH9_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH9_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH10_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH10_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH11_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH11_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH12_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "MONTH12_AMT",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
      ],
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA230/jvWMA235_03_LIST",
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
    storeCombo_Factory: {
      // 사업장
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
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
    storeCombo_Unit: {
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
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
    panelStore_MaterialFlag: {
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
    storeCombo_WareHouse_Out: {
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO100/jvWCO103_01_LIST",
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
    // storeCombo_Plant: {
    //   autoLoad: false,
    //   proxy: {
    //     type: "ajax",
    //     url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
    //     reader: {
    //       type: "json",
    //       rootProperty: "data",
    //     },
    //   },
    // },
    storeCombo_Plant: {
      autoLoad: true,
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        },
        extraParams: {
          CODE_ID1: "132",
        },
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },
  },
});
