/***************************************************************************
 * 프로그램명 : 생산관리 > 생산계획관리 > BOM 구매요청 등록
 * 파  일  명 : WPR306_ST
 * 작  성  자 :
 * 작  성  일 :
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : BOM 구매요청 등록 store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR300.WPR306_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WPR306',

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
        { name: 'BOXCAN_QTY', type: 'number' },
        { name: 'PALLETE_QTY', type: 'number' },
        { name: 'KG_QTY', type: 'number' },
        { name: 'ORDER_UPRICE_QTY', type: 'number' },
        { name: 'ORDER_PRICE', type: 'number' },
        { name: 'ORDER_AMOUNT', type: 'number' },
        { name: 'ORDER_FOR_PRICE', type: 'number' },
        { name: 'ORDER_FOR_AMOUNT', type: 'number' },
        { name: 'VAT_AMOUNT', type: 'number' },
        { name: 'TOTAL_AMOUNT', type: 'number' },
        { name: 'striSAVE_TIME_STOCK_QTYng', type: 'number' },
        { name: 'SHIPPING_QTY', type: 'number' },
        { name: 'BOM_FLAG', type: 'bool' },
        { name: 'CONFIRM_BOM_FLAG', type: 'bool' },
		{ name: 'DIVIDED', type: 'bool' }
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR306_01_LIST',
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
        { name: 'NEED_QUNTINITY', type: 'number' },
        { name: 'TOTAL_NEED_QTY', type: 'number' },
        { name: 'ORDER_QTY', type: 'number' },
        { name: 'SAFE_INVOICE', type: 'number' },
        { name: 'NOW_QTY', type: 'number' },
        { name: 'INPUT_QTY', type: 'number' },
        { name: 'OUT_QTY', type: 'number' },
        { name: 'LACK_QTY', type: 'number' },
        { name: 'BOM_QTY', type: 'number' },
        { name: 'MAT_REQ_QTY', type: 'number' },
        { name: 'SUB_ASSY_FLAG', type: 'bool' },
        { name: 'CA_OUT_FLAG', type: 'bool' },
        {
          name: 'KI_ORDER_QTY',
          type: 'number',
          convert: function (value) {
            return value > 0 ? parsenumber(value) : null;
          },
        },
        {
          name: 'REQ_OUT_QTY',
          type: 'number',
          convert: function (value) {
            return value > 0 ? parsenumber(value) : null;
          },
        },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR306_02_IUD',
          read: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR306_02_LIST',
          update: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR306_02_IUD',
          destroy: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR306_02_IUD',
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
    gridStore_BOM2: {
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
        { name: 'NEED_QUNTINITY', type: 'number' },
        { name: 'TOTAL_NEED_QTY', type: 'number' },
        { name: 'ORDER_QTY', type: 'number' },
        { name: 'SAFE_INVOICE', type: 'number' },
        { name: 'NOW_QTY', type: 'number' },
        { name: 'INPUT_QTY', type: 'number' },
        { name: 'OUT_QTY', type: 'number' },
        { name: 'LACK_QTY', type: 'number' },
        {
          name: 'KI_ORDER_QTY',
          type: 'number',
          convert: function (value) {
            return value > 0 ? parsenumber(value) : null;
          },
        },
        {
          name: 'REQ_OUT_QTY',
          type: 'number',
          convert: function (value) {
            return value > 0 ? parsenumber(value) : null;
          },
        },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR306_02_IUD',
          read: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR306_03_LIST',
          update: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR306_02_IUD',
          destroy: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR306_02_IUD',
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
      // 구매요청세부내역 스토어
      fields: [
        { name: 'PURCHASE_SEQNO', type: 'number' },
        { name: 'REQ_QTY', type: 'number' },
        { name: 'SAVE_TIME_STOCK_QTY', type: 'number' },
        { name: 'T_ORDER_SEQNO', type: 'number' },
        { name: 'PURCHASE_QTY', type: 'number' },
        { name: 'PURCHASE_UPRICE', type: 'number' },
        { name: 'CNFRM_TIME_STOCK_QTY', type: 'number' },
        { name: 'ESTIMATE_UPRICE', type: 'number' },
        { name: 'FOR_UPRICE', type: 'number' },
        { name: 'PURCHASE_CNFRM_SEQNO', type: 'number' },
        { name: 'PURCHASE_FUPRICE', type: 'number' },
        { name: 'PURCHASE_FAMT', type: 'number' },
        { name: 'DELETE_FLAG', type: 'bool' },
        { name: 'CHECK_FLAG', type: 'bool' },
        { name: 'CLOSING_FLAG', type: 'bool' },
        { name: 'ORDER_CLOSING_FLAG', type: 'bool' },
        { name: 'EMERGENCY_FLAG', type: 'bool' },
        { name: 'REQ_QTY', type: 'number' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR306_05_IUD',
          //					read: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR306_05_LIST',
          update: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR306_05_IUD',
          destroy: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR306_05_IUD',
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
      },
    },
    gridStore_REQ: {
      autoLoad: false,
      fields: [
        { name: 'SELECT', type: 'bool' },
        { name: 'DELETE', type: 'bool' },
        { name: 'ORDER_QTY', type: 'number' },
        { name: 'OUTPUT_QTY', type: 'number' },
        { name: 'INPUT_QTY', type: 'number' },
        {
          name: 'OUT_DATE',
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
          create: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR306_03_IUD',
          read: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR306_03_LIST',
          update: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR306_03_IUD',
          destroy: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR306_03_IUD',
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
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '132',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    cboStore_DATA_AUDIT_FLAG: {
      data: [
        { CODE_ID: '2', CODE_NAME: '미확정' },
        { CODE_ID: '1', CODE_NAME: '확정' },
        { CODE_ID: '0', CODE_NAME: '전체' },
      ],
    },
  },
});
