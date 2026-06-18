/***************************************************************************
* 프로그램명 : 품질관리>제품검사>제품검사등록
 * 파  일  명 : WQC202_ST.js
 * 작  성  자 : 박우재
 * 작  성  일 : 2024.11.20
 * 수정이력 
 *    1. 2024.11.20
 *       - 수정자   : 박우재
 *       - 수정내역 : 

 * 설      명 : 제품검사등록 store
 ***************************************************************************/
Ext.define('iPlusERP.store.QC.WQC200.WQC202_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WQC202_ST',

  stores: {
    gridStore_01: {
      fields: [
        { name: 'INSPECT_REQ_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'DELIVERY_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'ORDER_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'INSPECT_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'INPUT_REQ_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'INPUT_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'FAKE_INPUT_QTY', type: 'number' },
        { name: 'INPUT_END_QTY', type: 'number' },
        { name: 'INPUT_GD_QTY', type: 'number' },
        { name: 'INPUT_NGD_QTY', type: 'number' },
        { name: 'INPUT_QTY', type: 'number' },
        { name: 'ORDER_QTY', type: 'number' },
        { name: 'PROD_PLAN_QTY', type: 'number' },
		{ name: 'PROD_QTY', type: 'number' },
        { name: 'OUT_SOURCING_FLAG', type: 'bool' },
        { name: 'LAST_WORK_FLAG', type: 'bool' },
        { name: 'DIVIDED', type: 'bool' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC202_01_LIST',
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

    gridStore_02: {
      fields: [
        { name: 'INSPECT_QTY', type: 'number' },
        { name: 'NGD_QTY', type: 'number' },
        { name: 'FLAW_QTY', type: 'number' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC202_02_IUD',
          read: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC202_02_LIST',
          update: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC202_02_IUD',
          destroy: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC202_02_IUD',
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

    gridStore_03: {
      fields: [
        //                { name: 'INSPECT_DATE', type: 'date' },
        { name: 'INSPECT_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'FINAL_OPTIME', type: 'date' },
        { name: 'INSPECT_QTY', type: 'number' },
        { name: 'GD_QTY', type: 'number' },
        { name: 'NGD_QTY', type: 'number' },
        { name: 'SAMPLE_QTY', type: 'number' },
        { name: 'INPUT_REQ_QTY', type: 'number' },
        { name: 'INPUT_QTY', type: 'number' },
        { name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC202_04_LIST',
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

    gridStore_04: {
      fields: [
        //                { name: 'INSPECT_DATE', type: 'date' },
        { name: 'INSPECT_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'FINAL_OPTIME', type: 'date' },
        { name: 'INSPECT_QTY', type: 'number' },
        { name: 'GD_QTY', type: 'number' },
        { name: 'NGD_QTY', type: 'number' },
        { name: 'SAMPLE_QTY', type: 'number' },
        { name: 'INPUT_REQ_QTY', type: 'number' },
        { name: 'INPUT_QTY', type: 'number' },
        { name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC202_05_LIST',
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

    storeCombo_Factory: {
      // 사업장
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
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

    storeCombo_SampleMethod: {
      // 검사방법
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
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

    storeCombo_ErrorExe: {
      // 부적합처리
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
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

    storeCombo_ReuseFlag: {
      // 특채조건여부
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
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

    storeCombo_ReuseContent: {
      // 특채조건내용
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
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

    // STORE COMBO - 검사결과
    storeCombo_ResultGbn: {
      data: [
        { CODE_NAME: '합격', CODE_ID: '1' },
        { CODE_NAME: '불합격', CODE_ID: '0' },
      ],
    },

    // STORE COMBO - 진행상태
    storeCombo_StateGbn: {
      data: [
        { CODE_NAME: '미완료', CODE_ID: '0' },
        { CODE_NAME: '완료', CODE_ID: '1' },
        { CODE_NAME: '전체', CODE_ID: '2' },
      ],
    },
  },
});
