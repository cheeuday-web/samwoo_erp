/***************************************************************************
 * 프로그램명 : 생산관리 > 생산계획관리 > 생산계획등록
 * 파  일  명 : WPR305_ST
 * 작  성  자 :
 * 작  성  일 :
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 생산계획등록 store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR300.WPR305_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WPR305',

  stores: {
    gridStore_Order: {
      fields: [
        {
          name: 'M_ORDER_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        },
        {
          name: 'M_DELIVERY_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        },
        {
          name: 'DELIVERY_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        },
        {
          name: 'OPTIME',
          type: 'date',
          dateReadFormat: 'YmdHi',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'PO_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        { name: 'ESTIMATE_PRICE', type: 'number' },
        { name: 'NEGO_AMOUNT', type: 'number' },
        { name: 'ORDER_UNIT_QTY', type: 'number' },
		{ name: 'PRODPLAN_QTY', type: 'number' },
        { name: 'BOXCAN_QTY', type: 'float' },
        { name: 'PALLETE_QTY', type: 'float' },
        { name: 'KG_QTY', type: 'float' },
        { name: 'ORDER_UPRICE_QTY', type: 'float' },
        { name: 'ORDER_PRICE', type: 'float' },
        { name: 'ORDER_AMOUNT', type: 'float' },
        { name: 'ORDER_FOR_PRICE', type: 'float' },
        { name: 'ORDER_FOR_AMOUNT', type: 'float' },
        { name: 'VAT_AMOUNT', type: 'float' },
        { name: 'TOTAL_AMOUNT', type: 'float' },
        { name: 'striSAVE_TIME_STOCK_QTYng', type: 'float' },
        { name: 'SHIPPING_QTY', type: 'float' },
        { name: 'BOM_FLAG', type: 'bool' },
        { name: 'DIVIDED', type: 'bool' },
		{ name: 'CONFIRM_BOM_FLAG', type: 'bool' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR305_01_LIST',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'data',
        },
        listeners: {
          exception: function (proxy, response, operation) {
            var obj = Ext.JSON.decode(response.responseText);
            Ext.MessageBox.show({
              title: '에러',
              msg: obj.message,
              icon: Ext.MessageBox.ERROR,
              buttons: Ext.Msg.OK,
            });
          },
        },
      },
    },
    gridStore_BOM: {
      fields: [
        { name: 'SELECT', type: 'bool' },
        { name: 'VIEW_SEQ', type: 'int' },
        { name: 'BOM_LEVEL', type: 'int' },
        {
          name: 'OUT_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        { name: 'NEED_QUNTINITY', type: 'float' },
        { name: 'TOTAL_NEED_QTY', type: 'float' },
        { name: 'ORDER_QTY', type: 'float' },
        {
          name: 'KI_ORDER_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: 'REQ_OUT_QTY',
          type: 'float',
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR305_02_IUD',
          read: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR305_02_LIST',
          update: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR305_02_IUD',
          destroy: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR305_02_IUD',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'data',
        },
        listeners: {
          exception: function (proxy, response, operation) {
            var obj = Ext.JSON.decode(response.responseText);
            Ext.MessageBox.show({
              title: '에러',
              msg: obj.message,
              icon: Ext.MessageBox.ERROR,
              buttons: Ext.Msg.OK,
            });
          },
        },
      },
    },
    gridStore_REG: {
      autoLoad: false,
      remoteSort: false,
      fields: [
        { name: 'MAT_SEQ', type: 'float' },
        { name: 'T_ORDER_HISTNO', type: 'float' },
        { name: 'T_ORDER_SEQNO', type: 'float' },
        {
          name: 'OUT_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        },
        {
          name: 'REG_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        },
        { name: 'SAVE_TIME_STOCK_QTY', type: 'float' },
        { name: 'ORDER_QTY', type: 'float' },
        { name: 'NOW_QTY1', type: 'number' },
        { name: 'NOW_QTY2', type: 'number' },
        { name: 'NOW_QTY3', type: 'number' },
      ],
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/MA/WMA500/jvWMA501_02_IUD',
          read: Ext.manifest.api_url + '/com/MA/WMA500/jvWMA501_01_LIST',
          update: Ext.manifest.api_url + '/com/MA/WMA500/jvWMA501_02_IUD',
          destroy: Ext.manifest.api_url + '/com/MA/WMA500/jvWMA501_02_IUD',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'data',
        },
        //DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
        listeners: {
          exception: function (proxy, response, operation) {
            var obj = Ext.JSON.decode(response.responseText);
            Ext.MessageBox.show({
              title: '에러',
              msg: obj.message,
              icon: Ext.MessageBox.ERROR,
              buttons: Ext.Msg.OK,
            });
          },
        },
      },
    },
    formStore: {
      autoLoad: false,
      remoteSort: false,
      //			grouper: {
      //				groupFn: function(item) {
      //					return Ext.util.Format.date(item.get('M_ORDER_DATE'), 'Y-m-d') + ' ' + item.get('M_CUSTOMER_NAME')
      //				}
      //			},
      fields: [
        {
          name: 'OUT_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        },
        {
          name: 'REG_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        },
        { name: 'SAVE_TIME_STOCK_QTY', type: 'float' },
        { name: 'ORDER_QTY', type: 'float' },
      ],
      proxy: {
        type: 'ajax',
        api: {
          //					create: Ext.manifest.api_url + '/com/MA/WMA500/jvWMA501_02_IUD',
          read: Ext.manifest.api_url + '/com/MA/WMA500/jvWMA501_01_LIST',
          //					update: Ext.manifest.api_url + '/com/MA/WMA500/jvWMA501_02_IUD',
          //					destroy: Ext.manifest.api_url + '/com/MA/WMA500/jvWMA501_02_IUD'
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'data',
        },
        //DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
        listeners: {
          exception: function (proxy, response, operation) {
            var obj = Ext.JSON.decode(response.responseText);
            Ext.MessageBox.show({
              title: '에러',
              msg: obj.message,
              icon: Ext.MessageBox.ERROR,
              buttons: Ext.Msg.OK,
            });
          },
        },
      },
    },
    gridStore_REQ: {
      autoLoad: false,
      fields: [
        { name: 'SELECT', type: 'bool' },
        { name: 'DELETE', type: 'bool' },
        { name: 'ORDER_QTY', type: 'float' },
        {
          name: 'OUT_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
		{
          name: 'OUTPUT_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'REG_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
      ],
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR305_03_IUD',
          read: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR305_03_LIST',
          update: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR305_03_IUD',
          destroy: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR305_03_IUD',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'data',
        },
        listeners: {
          exception: function (proxy, response, operation) {
            var obj = Ext.JSON.decode(response.responseText);
            Ext.MessageBox.show({
              title: '에러',
              msg: obj.message,
              icon: Ext.MessageBox.ERROR,
              buttons: Ext.Msg.OK,
            });
          },
        },
      },
    },
    storeCombo_01: {
      // 사업장 콤보
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA401_01_COMBO',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    storeCombo_OrderGbn: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_COMBO_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    storeCombo_Plant: {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
	cboStore_Warehouse: {
      autoLoad: true,
      extraParams: {
        FACTORY_CODE: "000001",
        PLANT_CODE: "",
        TYPE_FLAG: "",
      },

      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO100/jvWCO103_01_LIST",
		extraParams: {
           TYPE_FLAG: '1,2,3'
        },
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    }
  },
});
